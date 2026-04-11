import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
    try {
        const formData = await request.formData();

        const name = formData.get('name')?.toString() || '';
        const email = formData.get('email')?.toString() || '';
        const phoneCode = formData.get('phoneCode')?.toString() || '';
        const phone = formData.get('phone')?.toString() || '';
        const message = formData.get('message')?.toString() || '';
        const files = formData.getAll('attachments') as File[];

        const fullPhone = phone ? `${phoneCode} ${phone}`.trim() : '';

        // Environment Variables
        const env = typeof process !== 'undefined' && process.env ? process.env : (import.meta as any).env;
        const viteEnv = (import.meta as any).env;

        const resendApiKey = env.RESEND_API_KEY || viteEnv.RESEND_API_KEY;
        const targetEmail = 'ramm59026@gmail.com';

        if (!resendApiKey || resendApiKey === 'your_resend_api_key_here') {
            return new Response(JSON.stringify({ error: 'Resend API key is missing. Please set it in your .env file.' }), { status: 500 });
        }

        const resend = new Resend(resendApiKey);

        // Prepare email attachments
        const attachments = await Promise.all(
            files
                .filter(f => f.size > 0 && f.name)
                .map(async (file) => ({
                    filename: file.name,
                    content: Buffer.from(await file.arrayBuffer()),
                }))
        );

        // Send Email
        const { data, error } = await resend.emails.send({
            from: 'Portfolio Contact <onboarding@resend.dev>', // You can change this once you verify a domain
            to: [targetEmail],
            subject: `New Portfolio Message from ${name}`,
            replyTo: email,
            html: `
                <div style="font-family: sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; padding: 20px;">
                    <h2 style="color: #007bff; margin-top: 0;">New Inquiry Received</h2>
                    <p style="font-size: 16px;">You have a new message from your portfolio contact form:</p>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                    
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; width: 100px;">Name:</td>
                            <td style="padding: 8px 0;">${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                            <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                            <td style="padding: 8px 0;">${fullPhone || 'Not provided'}</td>
                        </tr>
                    </table>
                    
                    <div style="margin-top: 20px; padding: 15px; background-color: #f8f9fa; border-radius: 5px;">
                        <p style="font-weight: bold; margin-top: 0;">Message:</p>
                        <p style="white-space: pre-wrap; margin-bottom: 0;">${message}</p>
                    </div>
                    
                    <footer style="margin-top: 30px; font-size: 12px; color: #999; text-align: center;">
                        <p>Sent from your portfolio website</p>
                    </footer>
                </div>
            `,
            attachments: attachments.length > 0 ? attachments : undefined,
        });

        if (error) {
            console.error('Resend Error:', error);
            return new Response(JSON.stringify({ error: error.message }), { status: 500 });
        }

        return new Response(JSON.stringify({ success: true, messageId: data?.id }), { status: 200 });
    } catch (error: any) {
        console.error('API Error:', error);
        return new Response(JSON.stringify({ error: error.message || 'Internal Server Error' }), { status: 500 });
    }
};
