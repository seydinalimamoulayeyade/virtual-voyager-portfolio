import type { Locale } from "../../dictionaries";
import * as justifai from "./justifai";
import type { CaseStudy } from "./types";

// Une entrée par étude de cas ; la clé est le segment d'URL et le nom du projet en minuscules.
export const caseStudies: Record<string, Record<Locale, CaseStudy>> = { justifai };

export const caseStudySlugs = Object.keys(caseStudies);
