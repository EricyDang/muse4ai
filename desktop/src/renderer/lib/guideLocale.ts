import { DOCS, fold, pick, type L, type Locale as WebsiteLocale, type SearchEntry } from "@content/index";
import type { Locale } from "@shared/i18n";
import chinese from "./guide.zh-CN.json";

const translations: Readonly<Record<string, string>> = chinese;

/** Published pages and bundled screenshots have English and Vietnamese versions. */
export function guideSourceLocale(locale: Locale): WebsiteLocale {
  return locale === "vi" ? "vi" : "en";
}

export function guideText(value: L, locale: Locale): string {
  return locale === "zh-CN" ? translations[value.en] ?? value.en : pick(value, locale);
}

export function buildGuideIndex(locale: Locale): SearchEntry[] {
  return DOCS.map((article) => {
    const title = guideText(article.title, locale);
    const summary = guideText(article.summary, locale);
    const steps = article.steps.flatMap(({ title, body }) => [guideText(title, locale), guideText(body, locale)]);
    return {
      path: `/docs/${article.slug}`,
      kind: "doc",
      title,
      summary,
      titleKey: fold(title),
      haystack: fold([title, summary, ...steps].join(" ")),
    };
  });
}
