"use client";
import { useEffect, useRef } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position:"fixed", width:350, height:350,
        background:"radial-gradient(circle, rgba(var(--accent-rgb),0.04) 0%, transparent 70%)",
        borderRadius:"50%", pointerEvents:"none", zIndex:0,
        transform:"translate(-50%,-50%)",
        transition:"left 0.08s, top 0.08s",
      }}
    />
  );
}
