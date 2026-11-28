import { parseISO, format } from "date-fns";

export default function Date({ dateString }) {
  return <time dateTime={dateString}>{format(parseISO(dateString), "MMMM d, yyyy")}</time>;
}
