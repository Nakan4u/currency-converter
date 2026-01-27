export const formatDateTimeWithZone = (timestamp: number, fallback?: string) => {
  const date = new Date(timestamp * 1000);

  if (Number.isNaN(date.getTime())) {
    return fallback ?? "";
  }

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
};
