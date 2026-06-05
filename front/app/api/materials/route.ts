import { NextResponse } from 'next/server';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3000';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const response = await fetch(`${backendUrl}/sales-copilot/materials`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        {
          message: 'Nao foi possivel gerar os materiais.',
          status: response.status,
          details: data,
        },
        { status: response.status },
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        message: 'Falha ao conectar com o back-end.',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 502 },
    );
  }
}
