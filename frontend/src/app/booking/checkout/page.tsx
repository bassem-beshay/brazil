"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, ShieldCheck } from 'lucide-react';

type LegacySelection = {
  tour_name?: string;
  package_title?: string;
  start_date?: string;
};

const WHATSAPP_NUMBER = '5585999047787';

export default function WhatsAppCheckoutPage() {
  const [selection, setSelection] = useState<LegacySelection | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('checkout_package');
    if (!stored) return;
    try {
      setSelection(JSON.parse(stored));
    } catch {
      localStorage.removeItem('checkout_package');
    }
  }, []);

  const message = [
    'Olá! Quero atendimento para concluir minha reserva.',
    selection?.tour_name ? `Roteiro: ${selection.tour_name}` : '',
    selection?.package_title ? `Pacote: ${selection.package_title}` : '',
    selection?.start_date ? `Data: ${selection.start_date}` : '',
  ].filter(Boolean).join('\n');

  return (
    <main className="min-h-[75vh] bg-[#F8F9FA] px-6 py-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-premium sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-[#25D366]">
          <MessageCircle className="h-9 w-9" />
        </div>
        <span className="mt-6 block text-xs font-bold uppercase tracking-widest text-[#F59E0B]">Atendimento seguro</span>
        <h1 className="mt-2 text-3xl font-bold text-[#263238]">Reservas e pagamentos pelo WhatsApp</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#546E7A]">
          Não processamos pagamentos diretamente no site. Nossa equipe confirma disponibilidade,
          valores e condições pelo WhatsApp e envia as orientações adequadas para sua reserva.
        </p>
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-left text-xs leading-relaxed text-[#455A64]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4EA2]" />
          Confira sempre se o atendimento está sendo realizado pelos canais oficiais da Girassol Brasil Viagens e Turismo.
        </div>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-emerald-600"
        >
          <MessageCircle className="h-5 w-5" /> Continuar pelo WhatsApp
        </a>
        <Link href="/tours" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0B4EA2] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Voltar aos roteiros
        </Link>
      </div>
    </main>
  );
}
