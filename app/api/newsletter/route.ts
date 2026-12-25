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
      },
      body: JSON.stringify({
        email_address: email,
        type: "regular",
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json(
        { error: "Subscription failed. Please check the address and try again." },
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
