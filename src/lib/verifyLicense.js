import { headers } from "next/headers";

/**
 * Verifies the license and authorized domain.
 * This runs securely on the server side.
 */
export async function verifyLicense() {
    // 1. Bypass check in development mode
    if (process.env.NODE_ENV === "development") {
        return { valid: true };
    }

    try {
        // In Next.js 15+, headers() is asynchronous
        const headersList = await headers();
        const host = headersList.get("host") || "";

        // Normalize host (remove port if exists)
        const domain = host.split(":")[0];

        // 2. Load configuration from environment variables
        const authorizedDomain = process.env.AUTHORIZED_DOMAIN;
        const licenseKey = process.env.LICENSE_KEY;

        // 3. Verify Domain
        if (!authorizedDomain) {
            console.error("Configuration Error: AUTHORIZED_DOMAIN is missing.");
            return {
                valid: false,
                message: "Server configuration error: Missing domain authorization."
            };
        }

        // Flexible check for subdomains or exact match
        if (domain !== authorizedDomain && !domain.endsWith("." + authorizedDomain)) {
            console.warn(`Unauthorized domain attempt: ${domain}`);
            return {
                valid: false,
                message: "License verification failed: Unauthorized domain."
            };
        }

        // 4. Verify License Key
        if (!licenseKey) {
            console.error("Configuration Error: LICENSE_KEY is missing.");
            return {
                valid: false,
                message: "Server configuration error: Missing license key."
            };
        }

        const isValidKey = await validateLicenseKeyWithBackend(licenseKey, domain);

        if (!isValidKey) {
            return {
                valid: false,
                message: "License verification failed. Invalid license key."
            };
        }

        return { valid: true };

    } catch (error) {
        console.error("License verification exception:", error);
        return {
            valid: false,
            message: "An error occurred during license verification."
        };
    }
}

/**
 * Simulates a backend API check.
 */
async function validateLicenseKeyWithBackend(key, domain) {
    // In a real app, you would fetch your licensing server here.
    // const res = await fetch('https://licensing.example.com/api/verify', ...);

    // For this implementation, we require the key to follow a format
    // e.g., "LIC-" prefix to ensure it's not just random text.
    if (!key || !key.startsWith("LIC-")) {
        return false;
    }
    return true;
}
