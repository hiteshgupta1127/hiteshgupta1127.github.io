const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function formatMonthYear(isoDate: string) {
  return monthYear.format(new Date(isoDate));
}

const monthDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });

/** "Nov 09" */
export function formatMonthDay(isoDate: string) {
  return monthDay.format(new Date(isoDate));
}

/** "Nov 09, 2026" */
export function formatDate(isoDate: string) {
  return fullDate.format(new Date(isoDate));
}

export function formatYear(isoDate: string) {
  return isoDate.slice(0, 4);
}

/** "9.3.2 Kafka and RabbitMQ" → "9-3-2-kafka-and-rabbitmq", for heading anchors. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
