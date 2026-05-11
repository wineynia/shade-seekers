export type City = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

export type UvApiResponse = {
  hourly: {
    time: string[];
    uv_index: number[];
  };
};

export type ShadeHour = {
  time: string;
  uvIndex: number;
  label: string;
};
