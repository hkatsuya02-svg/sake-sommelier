"use client";

import { BottleColor, LabelStyle } from "@/types/sake";

interface SakeBottleProps {
  name: string;
  bottleColor?: BottleColor;
  labelStyle?: LabelStyle;
  size?: "sm" | "md" | "lg";
}

const bottleColors: Record<BottleColor, { body: string; highlight: string; shadow: string }> = {
  clear: { body: "#e8e4dc", highlight: "#f5f2eb", shadow: "#c8c4bc" },
  green: { body: "#2d5a3d", highlight: "#3d7a5d", shadow: "#1d3a2d" },
  brown: { body: "#5a3d2d", highlight: "#7a5d4d", shadow: "#3a2d1d" },
  blue: { body: "#2d3d5a", highlight: "#4d5d7a", shadow: "#1d2d3a" },
  black: { body: "#2a2a2a", highlight: "#3a3a3a", shadow: "#1a1a1a" },
};

const labelColors: Record<LabelStyle, { bg: string; text: string; accent: string }> = {
  classic: { bg: "#f5f0e6", text: "#1a1209", accent: "#C5A572" },
  modern: { bg: "#1a1209", text: "#f5f0e6", accent: "#C5A572" },
  minimal: { bg: "transparent", text: "#f5f0e6", accent: "#C5A572" },
  calligraphy: { bg: "#f5f0e6", text: "#1a1209", accent: "#8b0000" },
};

const sizes = {
  sm: { width: 40, height: 100, fontSize: 14 },
  md: { width: 52, height: 130, fontSize: 18 },
  lg: { width: 64, height: 160, fontSize: 22 },
};

export function SakeBottle({
  name,
  bottleColor = "green",
  labelStyle = "classic",
  size = "md",
}: SakeBottleProps) {
  const colors = bottleColors[bottleColor];
  const label = labelColors[labelStyle];
  const s = sizes[size];
  const char = name.charAt(0);

  const neckW = s.width * 0.35;
  const neckH = s.height * 0.25;
  const bodyW = s.width;
  const bodyH = s.height * 0.6;
  const shoulderH = s.height * 0.1;
  const capH = s.height * 0.05;

  const cx = s.width / 2;
  const totalH = capH + neckH + shoulderH + bodyH;

  return (
    <svg
      width={s.width + 4}
      height={totalH + 4}
      viewBox={`-2 -2 ${s.width + 4} ${totalH + 4}`}
      className="drop-shadow-lg"
    >
      <defs>
        <linearGradient id={`bottle-${name}-grad`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={colors.shadow} />
          <stop offset="35%" stopColor={colors.body} />
          <stop offset="55%" stopColor={colors.highlight} />
          <stop offset="100%" stopColor={colors.shadow} />
        </linearGradient>
        <linearGradient id={`bottle-${name}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b7355" />
          <stop offset="50%" stopColor="#C5A572" />
          <stop offset="100%" stopColor="#8b7355" />
        </linearGradient>
      </defs>

      {/* Cap */}
      <rect
        x={cx - neckW / 2 - 1}
        y={0}
        width={neckW + 2}
        height={capH}
        rx={2}
        fill={`url(#bottle-${name}-cap)`}
      />

      {/* Neck */}
      <rect
        x={cx - neckW / 2}
        y={capH}
        width={neckW}
        height={neckH}
        rx={1}
        fill={`url(#bottle-${name}-grad)`}
      />

      {/* Shoulder (trapezoid as path) */}
      <path
        d={`M ${cx - neckW / 2} ${capH + neckH}
            L ${0} ${capH + neckH + shoulderH}
            L ${bodyW} ${capH + neckH + shoulderH}
            L ${cx + neckW / 2} ${capH + neckH} Z`}
        fill={`url(#bottle-${name}-grad)`}
      />

      {/* Body */}
      <rect
        x={0}
        y={capH + neckH + shoulderH}
        width={bodyW}
        height={bodyH}
        rx={3}
        fill={`url(#bottle-${name}-grad)`}
      />

      {/* Label */}
      {labelStyle !== "minimal" ? (
        <>
          <rect
            x={bodyW * 0.1}
            y={capH + neckH + shoulderH + bodyH * 0.15}
            width={bodyW * 0.8}
            height={bodyH * 0.55}
            rx={2}
            fill={label.bg}
            opacity={0.95}
          />
          {/* Label accent line */}
          <rect
            x={bodyW * 0.15}
            y={capH + neckH + shoulderH + bodyH * 0.18}
            width={bodyW * 0.7}
            height={1}
            fill={label.accent}
            opacity={0.6}
          />
          <rect
            x={bodyW * 0.15}
            y={capH + neckH + shoulderH + bodyH * 0.63}
            width={bodyW * 0.7}
            height={1}
            fill={label.accent}
            opacity={0.6}
          />
          {/* Character */}
          <text
            x={cx}
            y={capH + neckH + shoulderH + bodyH * 0.48}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={s.fontSize}
            fontFamily="'Noto Serif JP', serif"
            fontWeight="bold"
            fill={label.text}
          >
            {char}
          </text>
        </>
      ) : (
        /* Minimal: just the character */
        <text
          x={cx}
          y={capH + neckH + shoulderH + bodyH * 0.45}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={s.fontSize}
          fontFamily="'Noto Serif JP', serif"
          fontWeight="bold"
          fill={label.text}
          opacity={0.8}
        >
          {char}
        </text>
      )}

      {/* Highlight reflection */}
      <rect
        x={bodyW * 0.65}
        y={capH + neckH + shoulderH + 4}
        width={2}
        height={bodyH * 0.8}
        rx={1}
        fill="white"
        opacity={0.08}
      />
    </svg>
  );
}
