// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const FRAME_COUNT = 88;

// export default function ScrollSequence() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;

//     if (!canvas) return;

//     const context = canvas.getContext("2d");

//     if (!context) return;

//     const images: HTMLImageElement[] = [];

//     for (let i = 1; i <= FRAME_COUNT; i++) {
//       const img = new Image();

//       img.src = `/frames/frame-${String(i).padStart(4, "0")}.webp`;

//       images.push(img);
//     }

//    const render = (index: number) => {
//   const image = images[index];

//   if (!image || !image.complete) return;

//   const width = window.innerWidth;
//   const height = window.innerHeight;

//   canvas.width = width;
//   canvas.height = height;

//   const imageRatio = image.naturalWidth / image.naturalHeight;
//   const canvasRatio = width / height;

//   let drawWidth;
//   let drawHeight;

//   if (imageRatio > canvasRatio) {
//     // Image is wider than the screen
//     drawHeight = height;
//     drawWidth = height * imageRatio;
//   } else {
//     // Image is taller than the screen
//     drawWidth = width;
//     drawHeight = width / imageRatio;
//   }

//   const x = (width - drawWidth) / 2;
//   const y = (height - drawHeight) / 2;

//   context.clearRect(0, 0, width, height);

//   context.drawImage(
//     image,
//     x,
//     y,
//     drawWidth,
//     drawHeight
//   );
// };

//     images[0].onload = () => {
//       render(0);
//     };

//     const animation = {
//       frame: 0,
//     };

//     gsap.to(animation, {
//       frame: FRAME_COUNT - 1,
//       snap: "frame",
//       ease: "none",

//       scrollTrigger: {
//         trigger: canvas,
//         start: "top top",
//         end: "+=3000",
//         scrub: true,
//         pin: true,
//       },

//       onUpdate: () => {
//         render(Math.round(animation.frame));
//       },
//     });

//     return () => {
//       ScrollTrigger.getAll().forEach((trigger) => {
//         trigger.kill();
//       });
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       className="h-screen w-full object-cover"
//     />
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const FRAME_COUNT = 88;

// export default function ScrollSequence() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const text1Ref = useRef<HTMLDivElement>(null);
//   const text2Ref = useRef<HTMLDivElement>(null);
//   const text3Ref = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const section = sectionRef.current;
//     const canvas = canvasRef.current;

//     if (!section || !canvas) return;

//     const context = canvas.getContext("2d");
//     if (!context) return;

//     const images: HTMLImageElement[] = [];

//     for (let i = 1; i <= FRAME_COUNT; i++) {
//       const img = new Image();
//       img.src = `/frames/frame-${String(i).padStart(4, "0")}.webp`;
//       images.push(img);
//     }

//     let currentFrame = 0;

//     const render = (index: number) => {
//       const image = images[index];

//       if (!image || !image.complete || !image.naturalWidth) {
//         return;
//       }

//       const width = window.innerWidth;
//       const height = window.innerHeight;

//       if (canvas.width !== width || canvas.height !== height) {
//         canvas.width = width;
//         canvas.height = height;
//       }

//       const imageRatio = image.naturalWidth / image.naturalHeight;
//       const canvasRatio = width / height;

//       let drawWidth: number;
//       let drawHeight: number;

//       if (imageRatio > canvasRatio) {
//         drawHeight = height;
//         drawWidth = height * imageRatio;
//       } else {
//         drawWidth = width;
//         drawHeight = width / imageRatio;
//       }

//       const x = (width - drawWidth) / 2;
//       const y = (height - drawHeight) / 2;

//       context.clearRect(0, 0, width, height);
//       context.drawImage(image, x, y, drawWidth, drawHeight);
//     };

//     images.forEach((image, index) => {
//       image.onload = () => {
//         if (index === currentFrame) {
//           render(currentFrame);
//         }
//       };
//     });

//     const handleResize = () => render(currentFrame);
//     window.addEventListener("resize", handleResize);

//     const animation = { frame: 0 };

//     const ctx = gsap.context(() => {
//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           trigger: section,
//           start: "top top",
//           end: "+=3000",
//           scrub: 1,
//           pin: true,
//           anticipatePin: 1,
//         },
//       });

//       // Frame animation runs throughout the scroll.
//       timeline.to(
//         animation,
//         {
//           frame: FRAME_COUNT - 1,
//           duration: 3,
//           ease: "none",
//           onUpdate: () => {
//             currentFrame = Math.round(animation.frame);
//             render(currentFrame);
//           },
//         },
//         0,
//       );

//       // First text: appears, stays briefly, then disappears.
//       timeline
//         .to(text1Ref.current, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.1)
//         .to(text1Ref.current, { autoAlpha: 0, y: -40, duration: 0.2 }, 0.8);

//       // Second text.
//       timeline
//         .to(text2Ref.current, { autoAlpha: 1, y: 0, duration: 0.2 }, 1.05)
//         .to(text2Ref.current, { autoAlpha: 0, y: -40, duration: 0.2 }, 1.8);

//       // Final text.
//       timeline
//         .to(text3Ref.current, { autoAlpha: 1, y: 0, duration: 0.2 }, 2.05)
//         .to(text3Ref.current, { autoAlpha: 0, y: -30, duration: 0.2 }, 2.85);
//     }, section);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//       ctx.revert();
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-screen w-full overflow-hidden bg-black"
//     >
//       {/* Background frame animation */}
//       <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

//       {/* Dark overlay for readable text */}
//       <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />

     

//       {/* Text overlays */}
//       <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center text-white">
//         {/* Text 1 */}

//          <div ref={text1Ref} className="absolute max-w-4xl left-20">
//         <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300 sm:text-base">
//           Discover the Himalayas
//         </p>
//         <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
//             Find your path
//           </p>
//           <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
//             Your next adventure
//           </p>
//       </div>
//         <div ref={text1Ref} className="absolute max-w-4xl left-20">
//           <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300 sm:text-base">
//             Discover the Himalayas
//           </p>

//           <h1 className="text-4xl font-bold leading-tight sm:text-6xl md:text-7xl">
//             The mountains
//             <br />
//             are calling.
//           </h1>

//           <p className="mx-auto mt-5 max-w-xl text-base text-white/80 sm:text-lg">
//             Escape the ordinary. Find yourself in the wild.
//           </p>
//         </div>

//         {/* Text 2 */}
//         <div ref={text2Ref} className="absolute max-w-4xl">
          

//           <h2 className="text-4xl font-bold leading-tight sm:text-6xl md:text-7xl">
//             Every trail
//             <br />
//             tells a story.
//           </h2>

//           <p className="mx-auto mt-5 max-w-xl text-base text-white/80 sm:text-lg">
//             Explore breathtaking trails and unforgettable views.
//           </p>
//         </div>

//         {/* Text 3 */}
//         <div ref={text3Ref} className="absolute max-w-4xl">
          

//           <h2 className="text-4xl font-bold leading-tight sm:text-6xl md:text-7xl">
//             Your journey
//             <br />
//             begins here.
//           </h2>

//           <p className="mx-auto mt-5 max-w-xl text-base text-white/80 sm:text-lg">
//             Discover your next Himalayan adventure.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }




"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 88;

export default function ScrollSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  // Left side: changing captions
  const caption1Ref = useRef<HTMLParagraphElement>(null);
  const caption2Ref = useRef<HTMLParagraphElement>(null);
  const caption3Ref = useRef<HTMLParagraphElement>(null);

  // Right side: animated content
  const content1Ref = useRef<HTMLDivElement>(null);
  const content2Ref = useRef<HTMLDivElement>(null);
  const content3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const scrollCue = scrollCueRef.current;

    if (!section || !canvas || !scrollCue) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const images: HTMLImageElement[] = [];
    let currentFrame = 0;
    let frameRequest = 0;
    let isActive = true;

    const render = (index: number) => {
      const image = images[index];

      if (!image?.complete || !image.naturalWidth) return;

      const width = window.innerWidth;
      const height = window.innerHeight;

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";

      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = width / height;

      let drawWidth: number;
      let drawHeight: number;

      if (imageRatio > canvasRatio) {
        drawHeight = height;
        drawWidth = height * imageRatio;
      } else {
        drawWidth = width;
        drawHeight = width / imageRatio;
      }

      context.clearRect(0, 0, width, height);

      context.drawImage(
        image,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight
      );
    };

    const scheduleRender = (index: number) => {
      currentFrame = Math.max(0, Math.min(FRAME_COUNT - 1, index));

      if (frameRequest || !isActive) return;

      frameRequest = window.requestAnimationFrame(() => {
        frameRequest = 0;
        render(currentFrame);
      });
    };

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.loading = "eager";
      img.src = `/frames/frame-${String(i).padStart(4, "0")}.webp`;

      img.onload = () => {
        if (i - 1 === currentFrame) {
          scheduleRender(currentFrame);
        }
      };

      images.push(img);
    }

    scheduleRender(0);

    const animation = { frame: 0 };

    const ctx = gsap.context(() => {
      const captions = [
        caption1Ref.current,
        caption2Ref.current,
        caption3Ref.current,
      ];

      const contents = [
        content1Ref.current,
        content2Ref.current,
        content3Ref.current,
      ];

      // Hide all captions and position content below its final position.
      gsap.set(captions, { autoAlpha: 0 });
      gsap.set(contents, { autoAlpha: 0, y: 100 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3000",
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Animate all 88 background frames.
      timeline.to(
        animation,
        {
          frame: FRAME_COUNT - 1,
          duration: 3,
          ease: "none",
          onUpdate: () => {
            scheduleRender(Math.round(animation.frame));
          },
        },
        0
      );

      const scenes = [
        { caption: captions[0], content: contents[0], start: 0.1 },
        { caption: captions[1], content: contents[1], start: 1.1 },
        { caption: captions[2], content: contents[2], start: 2.1 },
      ];

      scenes.forEach(({ caption, content, start }) => {
        // Left caption changes without moving the left column.
        timeline
          .to(
            caption,
            {
              autoAlpha: 1,
              duration: 0.15,
            },
            start
          )
          .to(
            caption,
            {
              autoAlpha: 0,
              duration: 0.15,
            },
            start + 0.75
          );

        // Right content enters from below and exits above.
        timeline
          .to(
            content,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            start
          )
          .to(
            content,
            {
              autoAlpha: 0,
              y: -80,
              duration: 0.2,
              ease: "power2.in",
            },
            start + 0.75
          );
      });
    }, section);

    const handleResize = () => scheduleRender(currentFrame);
    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > previousScrollY + 4) {
        gsap.to(scrollCue, {
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.out",
        });
        window.removeEventListener("scroll", handleScroll);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      isActive = false;
      window.cancelAnimationFrame(frameRequest);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-black text-white"
    >
      {/* Background animation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />

      {/* Background contrast */}
      <div className="pointer-events-none absolute inset-0 bg-black/25" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0, 0, 0, 0.6), transparent, rgba(0, 0, 0, 0.2))",
        }}
      />

      <div ref={scrollCueRef} className="pointer-events-none absolute left-1/2 top-28 z-20 -translate-x-1/2 text-center text-white sm:top-32">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-emerald-300 sm:text-xs">
          Scroll down
        </p>
        <p className="mt-2 text-sm font-medium text-white/75 sm:text-base">
          Chase the sunrise
        </p>
        <div className="mt-3 flex justify-center gap-1 text-emerald-300" aria-hidden="true">
          <span className="animate-bounce text-lg [animation-delay:-0.2s]">⌄</span>
          <span className="animate-bounce text-lg [animation-delay:-0.1s]">⌄</span>
          <span className="animate-bounce text-lg">⌄</span>
        </div>
      </div>


      <div className="relative px-8 md:px-16 lg:px-20 top-40">
  <div className="sticky top-1/2 -translate-y-1/2 flex justify-center">
    <p
      ref={caption1Ref}
      className="absolute top-0 -translate-y-1/2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300 sm:text-sm"
    >
      Discover the Himalayas
    </p>

    <p
      ref={caption2Ref}
      className="absolute top-0 -translate-y-1/2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300 sm:text-sm"
    >
      Find your path
    </p>

    <p
      ref={caption3Ref}
      className="absolute top-0 -translate-y-1/2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300 sm:text-sm"
    >
      Your next adventure
    </p>
  </div>
</div> 
      
{/* Alternating content layout */}
<div className="absolute inset-0 z-10">

  {/* First content - LEFT */}
  <div
    ref={content1Ref}
    className="absolute left-8 right-8 top-1/2 max-w-xl -translate-y-1/2 md:left-16 lg:left-24"
  >
    <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
      The mountains
      <br />
      are calling.
    </h1>

    <p className="mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg">
      Escape the ordinary. Find yourself in the wild.
      Discover breathtaking trails and untouched landscapes.
    </p>
  </div>

  {/* Second content - RIGHT */}
  <div
    ref={content2Ref}
    className="absolute left-8 right-8 top-1/2 ml-auto max-w-xl -translate-y-1/2 text-left md:left-auto md:right-16 lg:right-24"
  >
    <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
      Every trail
      <br />
      tells a story.
    </h2>

    <p className="mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg">
      Walk through majestic mountains, discover hidden valleys,
      and make memories along the way.
    </p>
  </div>

  {/* Third content - LEFT */}
  <div
    ref={content3Ref}
    className="absolute left-8 right-8 top-1/2 max-w-xl -translate-y-1/2 md:left-16 lg:left-24"
  >
    <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
      Your journey
      <br />
      begins here.
    </h2>

    <p className="mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg">
      Find your next Himalayan adventure and take the first
      step toward something extraordinary.
    </p>

    <span className="mt-8 inline-block rounded-full border border-white/40 px-6 py-3 text-sm font-medium hover:cursor-pointer">
      Explore the treks ↗
    </span>
  </div>

</div>

    </section>
  );
}
