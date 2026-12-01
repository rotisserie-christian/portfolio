/**
 * Validates and sends the message to the edge function.
 * @param {string} email 
 * @param {string} message 
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const handleSend = async (email, message, source = "home") => {
    const cleanEmail = email?.trim();
    const cleanMessage = message?.trim();

    if (!cleanEmail || !cleanMessage) {
        return { success: false, error: "Email and message are missing" };
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
        return { success: false, error: "Invalid email" };
    }

    // Length validation
    if (cleanMessage.length < 5) {
        return { success: false, error: "Message too short" };
    }
    if (cleanMessage.length > 500) {
        return { success: false, error: "Message too long" };
    }

    try {
        const response = await fetch(
            `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/handle-message`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                    apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                },
                body: JSON.stringify({ email: cleanEmail, message: cleanMessage, source }),
            }
        );

        if (!response.ok) {
            let errorMsg = "Failed to send";
            try {
                const body = await response.json();
                const message = body?.error || body?.message;
                if (typeof message === "string") errorMsg = message;
            } catch {
                // Non-JSON error body
            }
            throw new Error(errorMsg);
        }

        return { success: true };
    } catch (err) {
        console.error("Submission error:", err);
        return {
            success: false,
            error: err.message || "Error"
        };
    }
};
