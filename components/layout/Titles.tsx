"use client";

import { useState } from "react";

const options = [
  "DevOps",
  "DevSecOps",
  "Developer",
  "Data Scientist",
  "Tech Enthusiast",
  "Coder",
  "Tech Lover",
  "Software Engineer",
  "Agile Advocate",
  "Problem Solver",
  "Team Player",
  "Lifelong Learner",
  "Scientist",
  "DevSecOps",
  "A Friend",
  "AI Specialist",
];

const colors = [
  "text-green-500",
  "text-blue-500",
  "text-red-500",
  "text-yellow-500",
  "text-purple-500",
  "text-pink-500",
  "text-emerald-500",
  "text-orange-500",
  "text-cyan-500",
  "text-lime-500",
  "text-teal-500",
  "text-violet-500",
  "text-rose-500",
  "text-sky-500",
  "text-indigo-500",
  "text-fuchsia-500",
  "text-amber-500",
  "text-lavender-500",
  "text-mauve-500",
  "text-sage-500",
];

export default function Titles() {
  const [text, setText] = useState("My Portfolio");
  const [fade, setFade] = useState(false);
  const [color, setColor] = useState("");

  const handleHover = () => {
    setFade(true);

    setTimeout(() => {
      const randomText = options[Math.floor(Math.random() * options.length)];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      setText(randomText);
      setColor(randomColor);

      setFade(false);
    }, 150);
  };

  const handleLeave = () => {
    setFade(true);

    setTimeout(() => {
      setText("My Portfolio");
      setColor("");
      setFade(false);
    }, 150);
  };

  return (
    <h1
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      className={`
        cursor-pointer
        transition-all duration-300 
        hover:-translate-y-1
        ${fade ? "opacity-0" : "opacity-100"}
        ${color}
      `}
    >
      {text}
    </h1>
  );
}
