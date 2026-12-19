import type { Lang } from "../site";
import { en } from "./en";
import { es } from "./es";

export const strings = { en, es };
export const t = (lang: Lang) => strings[lang];
