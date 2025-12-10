import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import markdownIt from "markdown-it";
import { format } from "date-fns";

export function updateTailwindColors({ primary, secondary, text }) {
  document.documentElement.style.setProperty(
    "--color-primary-light",
    primary.light
  );
  document.documentElement.style.setProperty("--color-primary", primary.main);
  document.documentElement.style.setProperty(
    "--color-primary-dark",
    primary.dark
  );
  document.documentElement.style.setProperty("--color-secondary", secondary);
  document.documentElement.style.setProperty("--color-text", text);
}

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


const markdown = markdownIt({
  html: false,
  typographer: true,
})
  // Enable <ol> and <ul> items to not assume an HTML structure so we can keep numbering from responses.
  .disable("list");

export function renderMarkdown(txt = "") {
  let text = txt || "";
  if (text.startsWith("```")) {
    const markdownRegex = /```([\s\S]*?)```/g;
    text = text.replace(markdownRegex, "").trim();
    text = text.replace(/```/g, "");
  }
  return markdown.render(text);
}


export function getLocalStorage(key) {
  try {
    const item = localStorage.getItem(key);
    if (!item || item === 'undefined' || item === 'null') {
      return null;
    }
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error parsing localStorage key "${key}":`, error);
    return null;
  }
}

export function hex2RGB(hex){
  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}


export const formatDate = (date) => {
  return format(new Date(date), 'yyyy-MM-dd');
};

export const getDefaultDateRange = (days) => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
  
  return {
    start: formatDate(start),
    end: formatDate(end)
  };
};



export const getUTMParams = () => {
  const search = window.location.search || window.location.hash.split("?")[1] || "";
  const params = new URLSearchParams(search);

  return {
    utm_source: params.get("utm_source") || null,
    utm_medium: params.get("utm_medium") || null,
    utm_campaign: params.get("utm_campaign") || null,
    utm_term: params.get("utm_term") || null,
    utm_content: params.get("utm_content") || null,
  };
};