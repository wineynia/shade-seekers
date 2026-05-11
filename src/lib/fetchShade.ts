"use client";

import { ShadeHour, UvApiResponse, City } from "@/types/shade";

export const fetchShadeHours = async (city: City): Promise<ShadeHour[]> => {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&hourly=uv_index&timezone=auto`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`API request failed with status ${res.status}`);
    }

    const data: UvApiResponse = await res.json();

    const todayHours = data.hourly.time
      .map((time, index) => ({
        time,
        uvIndex: data.hourly.uv_index[index] || 0,
        label: getUVLabel(data.hourly.uv_index[index] || 0)
      }))
      .filter((item, index) => index < 24) // First 24 hours only
      .filter((item) => item.uvIndex >= 1 && item.uvIndex <= 2) // Low UV (1-2): Safest for shade-free outdoor time
      .filter((item) => {
        const hour = new Date(item.time).getHours()
        return hour >= 6 && hour <= 20 // Daytime only (6AM-8PM)
      }).slice(0, 8);
    return todayHours
  } catch (error) {
    console.error("fetchShadeHours error:", error);
    throw new Error("Could not load shade data");
  }
}

// WHO UV Index labels
const getUVLabel = (uv: number): string => {
  if (uv <= 2) return "Low - No protection needed"
  if (uv <= 5) return "Moderate - Seek shade midday"
  if (uv <= 7) return "High - Strong protection"
  if (uv <= 10) return "Very High - Extra protection"
  return "Extreme - Avoid midday sun"
}