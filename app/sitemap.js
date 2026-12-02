import { languages } from "../data/languages";
import { lessons } from "../data/lessons";

const BASE = "https://SIZNING-HAVOLA.vercel.app";

export default function sitemap() {
  return [
    { url: "https://zeinth-code.vercel.app/" },
    ...languages.map((l) => ({ url: `${BASE}/languages/${l.slug}` })),
    ...Object.entries(lessons).flatMap(([slug, list]) =>
      list.map((x) => ({ url: `${BASE}/languages/${slug}/${x.slug}` }))
    ),
  ];
}