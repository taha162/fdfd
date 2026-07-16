import "server-only";

import { cache } from "react";

import { cookies } from "next/headers";

import {
  DEFAULT_LOCALE,
  dir,
  isLocale,
  LOCALE_COOKIE,
  type Locale,
} from "./config";
import { dictionaries, type Dictionary } from "./dictionary";

/**
 * Resolves the active locale from the request cookie. Reading a cookie opts
 * public pages into per-request rendering — the expected trade for cookie
 * based i18n without `[locale]` route segments. Cached per request.
 */
export const getLocale = cache(async (): Promise<Locale> => {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
});

export type I18n = { locale: Locale; dir: "ltr" | "rtl"; t: Dictionary };

/** Locale + direction + resolved dictionary for the current request. */
export const getI18n = cache(async (): Promise<I18n> => {
  const locale = await getLocale();
  return { locale, dir: dir(locale), t: dictionaries[locale] };
});
