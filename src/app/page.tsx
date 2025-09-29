"use client";

import Image from "next/image";
import greenFern from "/public/assets/images/green-fern.jpg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
  let xPercent = 100;
  let direction = -1;

  useGSAP(() => {
    if (xPercent > 0) {
      xPercent = xPercent * direction;
    }
    gsap.to("#slider > p", {
      xPercent: xPercent,
      repeat: -1,
      duration: 10,
      ease: "linear",
    });
    gsap.to("#slider > p", {
      xPercent: xPercent,
      repeat: -1,
      duration: 10,
      ease: "linear",
      scrollTrigger: {
        trigger: document.documentElement,
        start: 0,
        end: window.innerHeight,
        markers: true,
        scrub: true,
        onUpdate: (e) => (direction = e.direction * -1),
      },
    });
  }, [direction]);

  return (
    <main className="relative flex w-full h-screen">
      <Image
        src={greenFern}
        alt="green fern photo"
        fill
        className="object-cover"
      />
      <div className="absolute bottom-0">
        <div
          id="slider"
          className="flex text-nowrap text-white text-[clamp(100px,_20vw,_180px)]"
        >
          <p>Capture Green Fern -</p>
          <p>Capture Green Fern -</p>
          <p>Capture Green Fern -</p>
        </div>
      </div>
    </main>
  );
}
