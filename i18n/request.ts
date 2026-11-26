import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export type AppLocale = "en" | "bn";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const locale: AppLocale = rawLocale === "bn" ? "bn" : "en";

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
