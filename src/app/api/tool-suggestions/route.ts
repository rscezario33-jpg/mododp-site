import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();

  const { name, email, role, idea, description } = data || {};

  if (!name || !email || !idea || !description) {
    return NextResponse.json(
      { ok: false, message: "Campos obrigatórios não preenchidos." },
      { status: 400 }
    );
  }

  // Aqui é o ponto para integrar com:
  // - Supabase (insert em tabela de sugestões)
  // - Envio de e-mail
  // - Automação via webhook (Make.com / n8n)
  console.log("Nova sugestão de ferramenta Modo DP:", {
    name,
    email,
    role,
    idea,
    description,
  });

  return NextResponse.json({ ok: true });
}
