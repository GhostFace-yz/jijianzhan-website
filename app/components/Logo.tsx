"use client";

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export default function Logo({ className = "", inverted = false }: LogoProps) {
  const bgColor = inverted ? "bg-white" : "bg-black";
  const lineColor = inverted ? "bg-black" : "bg-white";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo mark */}
      <div
        className={`h-5 w-6 shrink-0 rounded-tl-sm rounded-tr-lg rounded-br-sm rounded-bl-lg ${bgColor} flex justify-around items-center`}
      >
        <div className={`h-4 w-0.5 ${lineColor} rounded-lg rotate-45`}></div>
        <div className={`h-4 w-0.5 ${lineColor} rounded-lg rotate-45`}></div>
      </div>
      {/* Logo text */}
      <span className="text-white text-lg font-medium tracking-tight">
        极简栈
      </span>
    </div>
  );
}
