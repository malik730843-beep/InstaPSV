import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';
import { defaultLocale, isValidLocale } from '@/lib/geolocation';

export default getRequestConfig(async () => {
    // Serve English by default so crawlers and geo-routed reviewers always receive
    // consistent language matching the canonical URL and English guides.
    // Switch locale only when explicitly chosen via LanguageSwitcher (NEXT_LOCALE cookie).
    const cookieStore = await cookies();
    const localeCookie = cookieStore.get('NEXT_LOCALE')?.value;

    if (localeCookie && isValidLocale(localeCookie)) {
        return {
            locale: localeCookie,
            messages: (await import(`./messages/${localeCookie}.json`)).default,
        };
    }

    return {
        locale: defaultLocale,
        messages: (await import(`./messages/${defaultLocale}.json`)).default,
    };
});
