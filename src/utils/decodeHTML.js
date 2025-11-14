export function decodeHTML(str) {
  if (!str) return "";
  return str
    .replace(/&#8211;/g, "–")
    .replace(/&#038;/g, "&")
    .replace(/&#8217;/g, "’")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
}
