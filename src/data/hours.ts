export interface DayHours {
  day: string;
  open: string;
  close: string;
}

export const businessHours: DayHours[] = [
  { day: "Monday", open: "6:30am", close: "5:00pm" },
  { day: "Tuesday", open: "6:30am", close: "5:00pm" },
  { day: "Wednesday", open: "6:30am", close: "8:30pm" },
  { day: "Thursday", open: "6:30am", close: "8:30pm" },
  { day: "Friday", open: "6:30am", close: "8:30pm" },
  { day: "Saturday", open: "6:30am", close: "8:30pm" },
  { day: "Sunday", open: "6:30am", close: "5:00pm" },
];
