import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialiser Resend avec votre clé API
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      );
    }

    // Envoyer l'email
    const { data, error } = await resend.emails.send({
      from: `Portfolio Contact <onboarding@resend.dev>`, // Utilisez votre domaine vérifié
      to: ['aurlucefeudjio8@gmail.com'], // Votre email
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Nouveau message de contact</title>
            <style>
              body { font-family: Arial, sans-serif; background: #0a0a0a; color: #ededed; padding: 20px; }
              .container { max-width: 600px; margin: 0 auto; background: #1a1a1a; border-radius: 12px; padding: 30px; }
              h1 { color: #3b82f6; }
              .field { margin-bottom: 20px; }
              .label { color: #9ca3af; font-size: 14px; margin-bottom: 4px; }
              .value { color: #f3f4f6; font-size: 16px; }
              .divider { border: none; border-top: 1px solid #374151; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>📬 Nouveau message</h1>
              <div class="field">
                <div class="label">👤 Nom</div>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <div class="label">📧 Email</div>
                <div class="value">${email}</div>
              </div>
              <div class="field">
                <div class="label">📝 Sujet</div>
                <div class="value">${subject}</div>
              </div>
              <hr class="divider" />
              <div class="field">
                <div class="label">💬 Message</div>
                <div class="value">${message.replace(/\n/g, '<br/>')}</div>
              </div>
              <hr class="divider" />
              <p style="color: #6b7280; font-size: 12px;">
                Envoyé depuis le formulaire de contact du portfolio.
              </p>
            </div>
          </body>
        </html>
      `,
      text: `Nouveau message de ${name} (${email})\n\nSujet: ${subject}\n\nMessage:\n${message}`,
    });

    if (error) {
      console.error('Erreur Resend:', error);
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de l'email" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Email envoyé avec succès !' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur:', error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de l'email" },
      { status: 500 }
    );
  }
}