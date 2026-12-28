import moment from "moment";

export const formatDate = (date) => moment(date).format("D MMMM YYYY");

export const readingTime = (content = "") => {
  const words = content.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

// One or two lines for post lists. Code blocks make poor previews, so skip them.
export const excerpt = (content = "", length = 200) => {
  const text = content
    .replace(/```[\s\S]*?(```|$)/g, " ")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= length) return text;
  return `${text.slice(0, text.lastIndexOf(" ", length) + 1 || length).trim()}…`;
};

// The API sends the oldest post first.
export const newestFirst = (blogs = []) =>
  [...blogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
