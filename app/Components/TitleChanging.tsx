"use client";
import { useEffect, useState } from "react";

const titles = [
  "◀ GAME DEVELOPMENT ▶",
  "◀ WEB DEVELOPMENT ▶",
  "◀ MUSIC PRODUCTION ▶",
  "◀ 3D DESIGN ▶",
  "◀ SOFTWARE ENGINEERING ▶"
];

export default function TitleChanging() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % titles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
    <p className="md:text-xl text-lg  text-gray-600">
      {titles[index]}
    </p>
    </div>
  );
}