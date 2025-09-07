import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);

export const ageInDays = (birthDateISO: string, entryDateISO: string) => {
  const start = dayjs.utc(birthDateISO);
  const end = dayjs.utc(entryDateISO);
  return end.diff(start, "day");
};
