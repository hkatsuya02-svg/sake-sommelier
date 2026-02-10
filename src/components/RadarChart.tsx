"use client";

import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { SakeParams } from "@/types/sake";

const paramLabels: Record<keyof SakeParams, string> = {
  aroma: "香り",
  sweetness: "甘さ",
  body: "ボディ",
  acidity: "酸度",
  sharpness: "キレ",
};

interface RadarChartProps {
  sakeParams: SakeParams;
  idealParams?: SakeParams;
  sakeName?: string;
  dark?: boolean;
}

export function RadarChart({ sakeParams, idealParams, sakeName = "この日本酒", dark = false }: RadarChartProps) {
  const data = (Object.keys(paramLabels) as (keyof SakeParams)[]).map((key) => ({
    param: paramLabels[key],
    sake: sakeParams[key],
    ...(idealParams ? { ideal: idealParams[key] } : {}),
  }));

  // Light theme: use sumi/gold colors on frosted white cards
  const gridColor = dark ? "rgba(44,24,16,0.1)" : "#E8E3D8";
  const labelColor = dark ? "#4A3728" : "#1B2A4A";
  const tickColor = dark ? "rgba(74,55,40,0.4)" : "#999";
  const sakeStroke = dark ? "#8B6914" : "#1B2A4A";
  const sakeFill = dark ? "#8B6914" : "#1B2A4A";

  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke={gridColor} />
          <PolarAngleAxis
            dataKey="param"
            tick={{ fontSize: 12, fill: labelColor }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 5]}
            tick={{ fontSize: 10, fill: tickColor }}
            tickCount={6}
          />
          {idealParams && (
            <Radar
              name="理想"
              dataKey="ideal"
              stroke={dark ? "rgba(74,55,40,0.4)" : "#C5A572"}
              fill={dark ? "rgba(74,55,40,0.1)" : "#C5A572"}
              fillOpacity={dark ? 0.3 : 0.15}
              strokeWidth={2}
              strokeDasharray="5 5"
            />
          )}
          <Radar
            name={sakeName}
            dataKey="sake"
            stroke={sakeStroke}
            fill={sakeFill}
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: dark ? "#7A6B5A" : undefined }}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
