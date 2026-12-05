// Newsletter + waitlist sign-ups land here.
// TODO: forward to your email tool (Mailchimp, Klaviyo, ConvertKit…) using its API key from an environment variable.
export async function POST(req) {
  const { email, list } = await req.json().catch(() => ({}));
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false, error: 'Invalid email' }, { status: 400 });
  console.log('[subscribe]', list, email);
  return Response.json({ ok: true });
}
