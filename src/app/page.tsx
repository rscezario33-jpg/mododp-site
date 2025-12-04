"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

export default function Home() {
  const [suggestionForm, setSuggestionForm] = useState({
    name: "",
    email: "",
    role: "",
    idea: "",
    description: "",
  });
  const [suggestionStatus, setSuggestionStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSuggestionSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuggestionStatus("sending");

    try {
      const res = await fetch("/api/tool-suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(suggestionForm),
      });

      if (!res.ok) {
        throw new Error("Erro ao enviar sugestão");
      }

      setSuggestionStatus("success");
      setSuggestionForm({
        name: "",
        email: "",
        role: "",
        idea: "",
        description: "",
      });
    } catch {
      setSuggestionStatus("error");
    } finally {
      setTimeout(() => setSuggestionStatus("idle"), 5000);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-6">
          {/* Logo + nome */}
          <a href="#topo" className="flex items-center gap-3">
            <div className="relative w-9 h-9">
              <Image
                src="/logo-modo-dp-color.png"
                alt="Logo Modo DP"
                fill
                sizes="36px"
                className="object-contain"
                priority
              />
            </div>
            <span className="font-semibold text-sm md:text-base tracking-tight text-slate-900">
              Modo DP
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a
              href="#projeto"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              O projeto
            </a>
            <a
              href="#criador"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sobre o criador
            </a>
            <a
              href="#sugestoes"
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sugerir ferramenta
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://app.mododp.com"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              Acessar o sistema
            </a>
          </div>
        </div>
      </header>

      {/* HERO – LOGO + FRASES CURTAS */}
      <section
        id="topo"
        className="border-b border-slate-200 bg-slate-900 text-white"
      >
        <div className="max-w-6xl mx-auto px-4 py-14 md:py-18 flex flex-col md:flex-row items-center gap-10">
          {/* Logo grande / identidade visual */}
          <div className="flex-1 flex flex-col items-center md:items-start gap-5">
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-[#46549D]/25 via-[#C25B7A]/20 to-[#F76140]/25 blur-2xl" />
              <div className="relative w-28 h-28 md:w-32 md:h-32 mx-auto">
                <Image
                  src="/logo-modo-dp-white.png"
                  alt="Logo Modo DP"
                  fill
                  sizes="128px"
                  className="object-contain drop-shadow-md"
                  priority
                />
              </div>
            </div>

            <p className="text-[11px] md:text-xs font-medium tracking-[0.18em] uppercase text-slate-300 text-center md:text-left">
              Hub de Ferramentas para Departamento Pessoal
            </p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-center md:text-left">
              Tudo que o DP precisa
              <br />
              <span className="text-[#F76140]">
                para descomplicar a sua rotina.
              </span>
            </h1>

            <p className="text-sm md:text-base text-slate-200 max-w-xl text-center md:text-left">
              Modo DP é um hub digital pensado exclusivamente para quem vive
              Departamento Pessoal. Um espaço único para concentrar ferramentas,
              rotinas, prazos e decisões do dia a dia de DP.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2">
              <a
                href="https://app.mododp.com"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium bg-white text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Acessar o sistema
              </a>
              <span className="text-[11px] text-slate-300">
                Em construção · sistema em evolução contínua.
              </span>
            </div>
          </div>

          {/* Lado direito – conceito do produto */}
          <div className="flex-1 max-w-md w-full">
            <div className="rounded-3xl border border-slate-700 bg-slate-950/40 p-5 md:p-6">
              <p className="text-xs font-medium text-slate-300 mb-3">
                O que é o Modo DP?
              </p>
              <p className="text-sm text-slate-200 mb-4">
                É um hub de ferramentas focado em Departamento Pessoal, criado
                por alguém que vive DP há anos e decidiu transformar essa
                experiência em produto digital.
              </p>
              <div className="grid gap-3 text-[11px] text-slate-200">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <p>
                    Foco total nas dores reais de quem fecha prazos, confere
                    cálculos e responde pela rotina de DP.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <p>
                    Identidade visual pensada para ser o “modo de trabalho” de
                    quem vive Departamento Pessoal todos os dias.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F76140]" />
                  <p>
                    Projeto construído de forma aberta: você pode acompanhar e
                    influenciar as próximas ferramentas do hub.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O PROJETO – RESUMO */}
      <section
        id="projeto"
        className="py-10 md:py-12 bg-white border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3">
              Um hub para concentrar a vida do Departamento Pessoal.
            </h2>
            <p className="text-sm md:text-base text-slate-600 max-w-2xl">
              Em vez de espalhar as rotinas de DP em várias planilhas, sistemas e
              gambiarras, o Modo DP nasce como um ponto central. Um lugar único
              para organizar e simplificar o trabalho de quem lida com pessoas,
              prazos e legislação o tempo todo.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Visão do Modo DP
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <p>
                Ser o “modo ligado” do DP: quando o assunto é Departamento
                Pessoal, o profissional entra em modo focado, seguro e organizado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE O CRIADOR */}
      <section
        id="criador"
        className="py-10 md:py-12 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-[1.2fr_1fr] gap-8 items-start">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Sobre o criador
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3">
              Criado por alguém que vive Departamento Pessoal na prática.
            </h2>
            <p className="text-sm md:text-base text-slate-600 mb-4">
              O Modo DP é idealizado e desenvolvido por{" "}
              <span className="font-semibold">Rodrigo Cezario</span>, supervisor
              de Administração de Pessoal em Goiás, com experiência diária em
              CLT, cálculos trabalhistas e liderança de equipe.
            </p>
            <p className="text-sm md:text-base text-slate-600 mb-4">
              Além da rotina de DP, o Rodrigo desenvolve sistemas, automatiza
              processos e cria soluções digitais voltadas para folha, ponto,
              férias, rescisões e gestão de pessoas. O Modo DP junta essas duas
              frentes: conhecimento técnico de DP + desenvolvimento de produto.
            </p>
            <p className="text-sm text-slate-600">
              A proposta é simples: um hub feito por alguém de dentro do DP,
              pensando em quem também está no front, fechando prazos e cuidando
              de gente todos os dias.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm text-sm text-slate-700">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Pilares do Modo DP
            </p>
            <ul className="space-y-2">
              <li>• Falar a língua de quem faz DP na prática.</li>
              <li>• Ser simples na tela e inteligente nos bastidores.</li>
              <li>• Descomplicar a rotina, sem prometer mágica.</li>
              <li>• Evoluir ouvindo os profissionais de DP.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE SUGESTÕES DE FERRAMENTAS */}
      <section
        id="sugestoes"
        className="py-10 md:py-12 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Sugestões de ferramentas
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3">
              Quer sugerir uma ferramenta para o Modo DP?
            </h2>
            <p className="text-sm md:text-base text-slate-600 mb-4">
              A ideia do hub é crescer junto com os profissionais de Departamento
              Pessoal. Se você sente falta de alguma ferramenta ou rotina que
              facilitaria seu dia a dia, pode sugerir aqui.
            </p>
            <p className="text-sm text-slate-600">
              As sugestões ajudam a priorizar o que faz diferença na prática:
              rotinas críticas, conferências, alertas, visões e tudo que ajuda o
              DP a respirar um pouco mais aliviado.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <form
              className="space-y-3 text-sm"
              onSubmit={handleSuggestionSubmit}
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nome completo
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  placeholder="Digite seu nome"
                  value={suggestionForm.name}
                  onChange={(e) =>
                    setSuggestionForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  placeholder="voce@empresa.com.br"
                  value={suggestionForm.email}
                  onChange={(e) =>
                    setSuggestionForm((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tipo de atuação em DP
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  placeholder="Escritório contábil, DP interno, BPO, consultoria..."
                  value={suggestionForm.role}
                  onChange={(e) =>
                    setSuggestionForm((prev) => ({
                      ...prev,
                      role: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nome/idéia da ferramenta
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  placeholder="Ex.: conferência de férias, painel de prazos, etc."
                  value={suggestionForm.idea}
                  onChange={(e) =>
                    setSuggestionForm((prev) => ({
                      ...prev,
                      idea: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Como essa ferramenta ajudaria sua rotina de DP?
                </label>
                <textarea
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 min-h-[80px]"
                  placeholder="Conte rapidamente o problema que ela resolve, o fluxo, o tipo de cálculo ou controle que facilitaria..."
                  value={suggestionForm.description}
                  onChange={(e) =>
                    setSuggestionForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  required
                />
              </div>
              <button
                type="submit"
                disabled={suggestionStatus === "sending"}
                className="w-full rounded-full px-4 py-2.5 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {suggestionStatus === "sending"
                  ? "Enviando..."
                  : "Enviar sugestão de ferramenta"}
              </button>

              {suggestionStatus === "success" && (
                <p className="text-[11px] text-emerald-600">
                  Obrigado! Sua sugestão foi registrada.
                </p>
              )}
              {suggestionStatus === "error" && (
                <p className="text-[11px] text-rose-600">
                  Ocorreu um erro ao enviar. Tente novamente em instantes.
                </p>
              )}
              {suggestionStatus === "idle" && (
                <p className="text-[11px] text-slate-500">
                  Depois podemos conectar este formulário a um banco (Supabase)
                  ou enviar por e-mail automaticamente.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <span>
            © {new Date().getFullYear()} Modo DP. Todos os direitos reservados.
          </span>
          <span>Hub de Ferramentas para Departamento Pessoal.</span>
        </div>
      </footer>
    </main>
  );
}
