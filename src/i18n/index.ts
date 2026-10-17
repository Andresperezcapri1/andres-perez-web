import es from "./es.json";
import en from "./en.json";

export const ui = { es, en };
export type Lang = keyof typeof ui;
export const langs = Object.keys(ui) as Lang[];
