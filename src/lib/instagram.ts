/**
 * Instagram Graph API Utility
 * 
 * This utility uses the Instagram Graph API to fetch data.
 * Official Docs: https://developers.facebook.com/docs/instagram-api/guides/business-discovery
 */

const BASE_URL = 'https://graph.facebook.com/v21.0';

function getAccessToken(): string {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
    if (!token) throw new Error('INSTAGRAM_ACCESS_TOKEN is not configured');
    if (/^IG/i.test(token)) {
        throw new Error('INSTAGRAM_LOGIN_TOKEN_NOT_SUPPORTED: Token starts with IG (Instagram Login API), but Business Discovery requires a Facebook Graph API token (starting with EAA) with instagram_basic and pages_show_list.');
    }
    return token;
}

export interface IGProfile {
    id?: string;
    username: string;
    name?: string;
    biography?: string;
    profile_picture_url?: string;
    followers_count?: number;
    follows_count?: number;
    media_count?: number;
    media?: {
        data: IGMedia[];
    };
    stories?: {
        data: IGMedia[];
    };
    highlights?: {
        data: any[];
    };
}

export interface IGMedia {
    id: string;
    caption?: string;
    media_url: string;
    media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
    timestamp: string;
    permalink: string;
    thumbnail_url?: string;
    like_count?: number;
    comments_count?: number;
}

/**
 * Helper to extract username from Instagram URL
 */
export function parseUsername(input: string): string {
    if (!input) return '';
    let result = input.trim();
    try {
        if (result.includes('instagram.com/')) {
            // Get everything after instagram.com/
            const path = result.split('instagram.com/')[1];
            // Take the first segment (the username)
            const firstPart = path.split('/')[0];
            // Remove any query parameters like ?utm_source=...
            result = firstPart.split('?')[0];
        }
    } catch (e) {
        console.error("URL parsing failed:", e);
    }

    // Clean up @ and spaces
    result = result.replace(/[@]/g, '').trim();
    console.log(`Parsed username from "${input}" -> "${result}"`);
    return result;
}

/**
 * Step 1: Get the Facebook Pages linked to the User
 */
async function getPages() {
    const res = await fetch(`${BASE_URL}/me/accounts?access_token=${getAccessToken()}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return data.data; // List of pages
}

/**
 * Step 2: Get the Instagram Business Account ID from a Page ID
 */
async function getIGBusinessAccount(pageId: string) {
    const res = await fetch(`${BASE_URL}/${pageId}?fields=instagram_business_account&access_token=${getAccessToken()}`);
    const data = await res.json();
    if (data.error) return null;
    return data.instagram_business_account?.id;
}

/**
 * Main function to find your own Business ID
 */
export async function getMyIGBusinessId() {
    try {
        const pages = await getPages();
        if (!pages || pages.length === 0) {
            throw new Error("No Facebook Pages found linked to this account.");
        }

        // Try each page until we find an IG Business Account
        for (const page of pages) {
            const igId = await getIGBusinessAccount(page.id);
            if (igId) return igId;
        }

        throw new Error("No Instagram Business Accounts found linked to your pages.");
    } catch (error) {
        console.error("Error finding IG Business ID:", error);
        return null;
    }
}

async function fetchDiscovery(myIgId: string, targetUsername: string, includeStories: boolean) {
    const storyField = includeStories
        ? `,stories{id,caption,media_url,media_type,timestamp,permalink,thumbnail_url}`
        : '';
    const fields = `business_discovery.username(${targetUsername}){username,name,biography,profile_picture_url,followers_count,follows_count,media_count,media.limit(60){id,caption,media_url,media_type,timestamp,permalink,thumbnail_url,like_count,comments_count}${storyField}}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
        const res = await fetch(`${BASE_URL}/${myIgId}?fields=${fields}&access_token=${getAccessToken()}`, {
            signal: controller.signal
        });
        const data = await res.json();
        return data;
    } catch (error: any) {
        if (error.name === 'AbortError') {
            throw new Error("Meta API request timed out");
        }
        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
}

/**
 * Business Discovery: Fetch details of ANOTHER public Business/Creator account
 * @param myIgId Your own Business Account ID
 * @param targetUsername The username you want to look up
 */
export async function discoverProfile(myIgId: string, targetUsername: string): Promise<IGProfile | null> {
    let activeIgId = myIgId;
    let data = await fetchDiscovery(activeIgId, targetUsername, false);

    // If the configured IG Business Account ID does not match the current token,
    // auto-discover the linked IG Business Account ID from /me/accounts and retry.
    if (data.error && /unsupported get request|does not exist|missing permissions/i.test(data.error.message || '')) {
        const discoveredIgId = await getMyIGBusinessId();
        if (!discoveredIgId) {
            throw new Error(`NO_LINKED_IG_ACCOUNT: ${data.error.message}`);
        }
        if (discoveredIgId !== activeIgId) {
            activeIgId = discoveredIgId;
            data = await fetchDiscovery(activeIgId, targetUsername, false);
        }
    }

    if (data.error) {
        console.error("Business Discovery Error:", data.error.message);
        throw new Error(data.error.message);
    }

    // Best-effort check for stories separately so it never breaks the main profile lookup
    let storiesData = undefined;
    try {
        const withStories = await fetchDiscovery(activeIgId, targetUsername, true);
        if (!withStories.error && withStories.business_discovery?.stories) {
            storiesData = withStories.business_discovery.stories;
        }
    } catch {
        // Stories on business_discovery are typically unsupported by Meta Graph API; ignore safely.
    }

    const rawProfile = data.business_discovery;
    if (!rawProfile) return null;

    return {
        username: rawProfile.username,
        name: rawProfile.name,
        biography: rawProfile.biography,
        profile_picture_url: rawProfile.profile_picture_url,
        followers_count: rawProfile.followers_count,
        follows_count: rawProfile.follows_count,
        media_count: rawProfile.media_count,
        media: rawProfile.media,
        stories: storiesData ?? rawProfile.stories,
        highlights: rawProfile.highlights,
    };
}
