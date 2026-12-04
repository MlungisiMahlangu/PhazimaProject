type TurnstileResult =
  | { ok: true }
  | { ok: false; reason: "missing" | "rejected" | "unreachable" | "misconfigured" };

/**
 * Verify a Cloudflare Turnstile token when the feature is configured.
 * When no secret is set the form behaves exactly as before.
 */
export async function verifyTurnstile(
  token: string | undefined,
  ip: string,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return { ok: true };

  if (!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()) {
    return { ok: false, reason: "misconfigured" };
  }

  if (!token?.trim()) return { ok: false, reason: "missing" };

  try {
    const body = new URLSearchParams({
      secret,
      response: token.trim(),
    });
    if (ip && ip !== "unknown") body.set("remoteip", ip);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body, cache: "no-store" },
    );

    if (!response.ok) return { ok: false, reason: "unreachable" };

    const result = (await response.json()) as { success?: boolean };
    return result.success ? { ok: true } : { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}
