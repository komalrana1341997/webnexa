"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const plan = formData.get("plan"); // ✅ STEP 4 ADDED HERE

    try {
        await resend.emails.send({
            from: "onboarding@resend.dev",

            // ❗ IMPORTANT FIX
            to: "komalrana2019@gmail.com", // YOU receive this

            subject: "🚀 New Client Inquiry",
html: `
  <div style="font-family: Arial; line-height: 1.6;">
    <h2>🚀 New Client Inquiry</h2>

    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Plan:</strong> ${plan || "Not selected"}</p>

    <hr/>

    <p><strong>Message:</strong></p>
    <p style="background:#f4f4f4; padding:10px; border-radius:8px;">
      ${message}
    </p>
  </div>
`,
        });

        // OPTIONAL: Auto-reply to user
        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: email,
            subject: "We received your request 🚀",
            html: `
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111; max-width: 600px; margin: auto;">
    
    <h2 style="color: #6C63FF;">Hey ${name}, 👋</h2>
    
    <p>
      Thanks for reaching out — I’ve received your request and I’m excited to learn more about your project 🚀
    </p>

    <div style="background: #f4f4f7; padding: 16px; border-radius: 10px; margin: 20px 0;">
      <p style="margin: 0;"><strong>Selected Plan:</strong> ${plan || "We’ll discuss the best option for you"}</p>
    </div>

    <p>
      I’ll review your message and get back to you within <strong>24 hours</strong> with the next steps.
    </p>

    <p>
      In the meantime, if you have any references, ideas, or details — feel free to reply to this email.
    </p>

    <br/>

    <p>
      Looking forward to building something amazing together ✨
    </p>

    <p style="margin-top: 20px;">
      — <strong>Komal Rana</strong><br/>
      Web Developer
    </p>

    <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;" />

    <p style="font-size: 12px; color: #777;">
      This is an automated response confirming your request.
    </p>

  </div>
`
        });

        return { success: true };

    } catch (error) {
        return { success: false };
    }
}