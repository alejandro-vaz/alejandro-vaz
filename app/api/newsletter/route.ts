export async function POST(request: Request) {
    const apiKey = process.env.BUTTONDOWN_API_KEY;

    if (!apiKey) {
        return Response.json(
            { error: "Newsletter signup is not configured right now." },
            { status: 503 },
        );
    }

    let email: unknown;

    try {
        const body = (await request.json()) as { email?: unknown };
        email = body.email;
    } catch {
        return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    if (
        typeof email !== "string" ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    try {
        const response = await fetch("https://api.buttondown.com/v1/subscribers", {
            method: "POST",
            headers: {
                Authorization: `Token ${apiKey}`,
                "Content-Type": "application/json",
                "X-Buttondown-Collision-Behavior": "add",
            },
            body: JSON.stringify({
                email_address: email,
                type: "regular",
            }),
            cache: "no-store",
        });

        if (!response.ok) {
            const upstreamError = (await response.json().catch(() => null)) as {
                code?: unknown;
                detail?: unknown;
            } | null;
            const code = typeof upstreamError?.code === "string" ? upstreamError.code : undefined;
            const detail = typeof upstreamError?.detail === "string" ? upstreamError.detail : undefined;
            let error = "Buttondown could not complete the subscription.";

            if (response.status === 401) {
                error = "Buttondown rejected the API key. Check BUTTONDOWN_API_KEY.";
            } else if (response.status === 403) {
                error = "This Buttondown API key does not have permission to add subscribers.";
            } else if (code === "newsletter_not_accepting_subscribers") {
                error = "This newsletter is currently unable to accept new subscribers.";
            } else if (code === "subscriber_suppressed" || code === "email_blocked") {
                error = "Buttondown cannot add this address. Please contact the newsletter owner.";
            } else if (response.status === 429 || code === "rate_limited") {
                error = "Too many signup attempts. Please try again later.";
            } else if (detail) {
                error = detail.slice(0, 240);
            }

            return Response.json(
                { error, code },
                { status: 502 },
            );
        }

        return Response.json({ ok: true });
    } catch {
        return Response.json(
            { error: "Newsletter service is unavailable. Please try again." },
            { status: 502 },
        );
    }
}
