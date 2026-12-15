"use client";

import { useEffect, useRef } from "react";

/** The Telugu title "Mithra", lit by a torch that follows the pointer. */
export default function TorchTitle() {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const light = (x: number, y: number) => {
    const box = boxRef.current!, text = textRef.current!;
    const r = box.getBoundingClientRect(), q = text.getBoundingClientRect();
    box.style.setProperty("--x", `${x}px`);
    box.style.setProperty("--y", `${y}px`);
    text.style.setProperty("--tx", `${x - (q.left - r.left)}px`);
    text.style.setProperty("--ty", `${y - (q.top - r.top)}px`);
  };

  useEffect(() => {
    const box = boxRef.current!;
    const rest = () => light(box.clientWidth * 0.4, box.clientHeight * 0.45);
    const ro = new ResizeObserver(rest);
    ro.observe(box);
    document.fonts?.ready.then(rest);
    return () => ro.disconnect();
  }, []);

  const onPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    light(e.clientX - r.left, e.clientY - r.top);
  };

  return (
    <div id="mi" ref={boxRef} role="img" aria-label="The title Mithra in Telugu, lit by a torch" onPointerMove={onPointer} onPointerDown={onPointer}>
      <span ref={textRef} lang="te">
        మిత్ర
      </span>
    </div>
  );
}
