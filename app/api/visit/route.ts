import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const recipient = 'aurlucefeudjio8@gmail.com';

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Origine non autorisée' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Requête invalide' }, { status: 400 });
  }

  const path =
    typeof body === 'object' && body !== null && 'path' in body
      ? body.path
      : undefined;

  if (
    typeof path !== 'string' ||
    !path.startsWith('/') ||
    path.startsWith('//') ||
    path.length > 200 ||
    /[\r\n]/.test(path)
  ) {
    return NextResponse.json({ error: 'Page invalide' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured');
    return NextResponse.json(
      { error: "Le service d'email n'est pas configuré" },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [recipient],
      subject: '[Portfolio] Nouvelle visite',
      text: [
        'Une nouvelle session de visite a commencé.',
        `Page d’arrivée : ${path}`,
        `Heure : ${new Intl.DateTimeFormat('fr-FR', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'Africa/Douala',
        }).format(new Date())}`,
      ].join('\n'),
    });

    if (error) {
      console.error('Erreur Resend pour la notification de visite:', error);
      return NextResponse.json(
        { error: "Erreur lors de l'envoi de la notification" },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error('Erreur lors de la notification de visite:', error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de la notification" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
