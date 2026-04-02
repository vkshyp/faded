import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    //  Intro animation (letters)
    gsap.from(".char", {
      y: 80,
      opacity: 0,
      stagger: 0.05,
      duration: 1,
      ease: "power4.out",
    });

    //  Stats animation
    gsap.from(".stat", {
      y: 40,
      opacity: 0,
      stagger: 0.2,
      delay: 0.5,
    });

    //  Scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=150%",
        scrub: 1,
        pin: true,
      },
    });

    tl.to(".char", {
      y: -120,
      opacity: 0.7,
      stagger: 0.02,
    });

    tl.to(
      ".stat",
      {
        y: -50,
        scale: 1.1,
      },
      0
    );
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center bg-gradient-to-r from-green-700 via-green-800 to-green-900 overflow-hidden"
    >
      {/*  Overlay (behind everything) */}
      <div className="absolute inset-0 bg-black/30 z-0"></div>

      {/*  Top Stats */}
      <div className="absolute top-10 right-10 flex gap-4 z-10">
        <div className="stat bg-lime-500 text-black p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold">58%</h2>
          <p>Increase in pick up point use</p>
        </div>

        <div className="stat bg-gray-900 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold">27%</h2>
          <p>Increase in pick up point use</p>
        </div>
      </div>

      {/*  Heading */}
      <h1 className="z-10 text-[60px] md:text-[90px] font-extrabold tracking-[15px] flex text-white drop-shadow-lg text-center px-4">
        {"WELCOME ITZFIZZ".split("").map((char, i) => (
          <span key={i} className="char inline-block">
            {char}
          </span>
        ))}
      </h1>

      {/*  Bottom Stats */}
      <div className="absolute bottom-20 flex gap-6 z-10">
        <div className="stat bg-blue-400 text-black p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold">23%</h2>
          <p>Decreased in customer phone calls</p>
        </div>

        <div className="stat bg-orange-500 text-black p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold">40%</h2>
          <p>Decreased in customer phone calls</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;