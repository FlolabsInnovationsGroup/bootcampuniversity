"use client";

import { useEffect, useRef } from "react";

const SRC = "/testimonial-whitney.mp4";

/** Testimonial video: the source is attached only when the player comes within 400 px of the viewport. */
export function TestimonialVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const attach = () => {
      if (!v.getAttribute("src")) {
        v.src = SRC;
        v.preload = "metadata";
      }
    };
    if (!("IntersectionObserver" in window)) {
      attach();
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) {
          attach();
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} controls playsInline preload="none" data-src={SRC} aria-label="Whitney, internship testimonial"></video>;
}
