"use client";

import React, { useEffect, useState } from 'react';
import Script from 'next/script';
import {
  Phone, Mail, MessageCircle, MapPin, Clock,
  CheckCircle2, ShieldCheck, Sparkles
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';
import ResponsiveHeroMedia from '@/components/ResponsiveHeroMedia';
import { api } from '@/lib/api';

declare global {
  interface Window {
    girassolRecaptchaVerified?: (token: string) => void;
    girassolRecaptchaExpired?: () => void;
    grecaptcha?: { reset: () => void };
  }
}

export default function ContactPage() {
  const { MOCK_OFFICES } = useSiteContent();

  const getOfficeContactNumbers = (phone: string, whatsapp: string) => {
    const splitNumbers = (value: string) => value
      .split(/\r?\n|;\s*|\s+\/\s+(?=\+|\d)/)
      .map(number => number.trim())
      .filter(Boolean);

    return Array.from(new Set([
      ...splitNumbers(phone || ''),
      ...splitNumbers(whatsapp || ''),
    ]));
  };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: 'Egito Clássico: Cairo & Cruzeiro no Nilo',
    travelDate: '',
    adults: '2',
    children: '0',
    hotelCategory: '5-estrelas-luxo',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [miniForm, setMiniForm] = useState({ name: '', email: '', message: '' });
  const [recaptchaConfig, setRecaptchaConfig] = useState({ enabled: false, site_key: '' });
  const [recaptchaToken, setRecaptchaToken] = useState('');
  const [miniStatus, setMiniStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [miniMessage, setMiniMessage] = useState('');
  const salesWhatsapp = '5585999047787';

  useEffect(() => {
    api.get('/cms/contact-inquiries/')
      .then(response => setRecaptchaConfig(response.data))
      .catch(() => setRecaptchaConfig({ enabled: false, site_key: '' }));

    window.girassolRecaptchaVerified = token => setRecaptchaToken(token);
    window.girassolRecaptchaExpired = () => setRecaptchaToken('');
    return () => {
      delete window.girassolRecaptchaVerified;
      delete window.girassolRecaptchaExpired;
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const message = [
      `Olá! Quero solicitar um orçamento para ${formData.destination}.`,
      `Nome: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Telefone: ${formData.phone}`,
      `Data prevista: ${formData.travelDate || 'a definir'}`,
      `Adultos: ${formData.adults}`,
      `Categoria: ${formData.hotelCategory}`,
      formData.notes ? `Observações: ${formData.notes}` : '',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${salesWhatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setLoading(false);
    setSubmitted(true);
  };

  const handleMiniSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!recaptchaToken) {
      setMiniStatus('error');
      setMiniMessage('Confirme que você não é um robô antes de enviar.');
      return;
    }
    setMiniStatus('sending');
    setMiniMessage('');
    try {
      await api.post('/cms/contact-inquiries/', {
        ...miniForm,
        recaptcha_token: recaptchaToken,
      });
      setMiniStatus('success');
      setMiniMessage('Mensagem enviada com sucesso. Nossa equipe responderá no seu e-mail.');
      setMiniForm({ name: '', email: '', message: '' });
      setRecaptchaToken('');
      window.grecaptcha?.reset();
    } catch (error) {
      setMiniStatus('error');
      const detail = (
        typeof error === 'object' && error !== null && 'response' in error
          ? (error as { response?: { data?: { detail?: string } } }).response?.data?.detail
          : undefined
      );
      setMiniMessage(detail || (error instanceof Error ? error.message : 'Não foi possível enviar a mensagem.'));
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24">
      {/* 1. Hero Header */}
      <section className="relative h-72 bg-[#1A252C] flex items-center justify-center overflow-hidden">
        <ResponsiveHeroMedia src="/site-assets/7d6b87f2d9b6c89f.png" backdropClassName="opacity-15" imageClassName="opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A252C]/75 via-black/20 to-black/35" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block mb-2">
            Atendimento Personalizado &bull; Suporte 24/7
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 font-display">
            Fale Conosco & Solicite Seu Orçamento
          </h1>
          <p className="text-gray-200 text-xs sm:text-sm max-w-xl mx-auto font-light">
            Monte sua viagem sob medida com nossa equipe de especialistas no Egito e no Brasil.
          </p>
        </div>
      </section>

      {/* 2. Main Form & Info Grid */}
      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Interactive Quote Builder (Col-2) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-12 shadow-premium border border-gray-100" id="orcamento">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-[#0B4EA2]/10 text-[#0B4EA2] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#263238]">Conversa Preparada no WhatsApp!</h3>
              <p className="text-sm text-[#546E7A] max-w-md mx-auto leading-relaxed">
                Muito obrigado, <strong>{formData.name}</strong>. Envie a mensagem na janela do WhatsApp que foi aberta para nossa equipe preparar sua proposta personalizada.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-[#0B4EA2] text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow mt-4"
              >
                Enviar Nova Solicitação
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-8">
                <div className="flex items-center gap-2 text-[#0B4EA2] font-bold text-xs uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  Planeje Sua Jornada Sem Compromisso
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#263238]">
                  Solicitar Orçamento Personalizado
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Preencha o formulário abaixo e receba seu roteiro detalhado com tarifas exclusivas de operadora.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">Nome Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: João da Silva"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">E-mail *</label>
                    <input
                      type="email"
                      required
                      placeholder="Ex: joao@email.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">WhatsApp / Telefone com DDI *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: +55 (11) 99999-9999"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">Destino de Interesse *</label>
                    <select
                      value={formData.destination}
                      onChange={e => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    >
                      <option value="Egito Clássico: Cairo & Cruzeiro no Nilo">Egito Clássico: Cairo & Cruzeiro no Nilo (8 Dias)</option>
                      <option value="Egito Completo: Pirâmides, Nilo & Hurghada">Egito Completo: Pirâmides, Nilo & Hurghada (11 Dias)</option>
                      <option value="Egito, Jordânia (Petra) & Dubai">Multi-Destino: Egito, Jordânia & Dubai (14 Dias)</option>
                      <option value="Brasil Grand Luxury: Rio, Amazônia & Iguaçu">Brasil Grand Luxury: Rio, Amazônia & Iguaçu (10 Dias)</option>
                      <option value="Roteiro 100% Personalizado">Roteiro 100% Personalizado (Sob Medida)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">Data Prevista de Viagem</label>
                    <input
                      type="date"
                      value={formData.travelDate}
                      onChange={e => setFormData({ ...formData, travelDate: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">Adultos</label>
                    <select
                      value={formData.adults}
                      onChange={e => setFormData({ ...formData, adults: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    >
                      <option value="1">1 Adulto</option>
                      <option value="2">2 Adultos</option>
                      <option value="3">3 Adultos</option>
                      <option value="4+">4 ou mais Adultos (Grupo)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#263238] block mb-1.5">Categoria de Hotéis</label>
                    <select
                      value={formData.hotelCategory}
                      onChange={e => setFormData({ ...formData, hotelCategory: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                    >
                      <option value="5-estrelas-luxo">5 Estrelas Luxo (Padrão Girassol)</option>
                      <option value="5-estrelas-ultra">5 Estrelas Ultra-Luxo / Boutique</option>
                      <option value="4-estrelas-superior">4 Estrelas Superior</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#263238] block mb-1.5">Observações ou Pedidos Especiais</label>
                  <textarea
                    rows={3}
                    placeholder="Conte-nos sobre seus interesses especiais (Ex: voo de balão em Luxor, lua de mel, quartos conjugados, refeições especiais...)"
                    value={formData.notes}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs sm:text-sm outline-none focus:border-[#0B4EA2]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-[#082F5B] font-bold text-sm py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-wait disabled:opacity-70"
                >
                  {loading ? "Abrindo WhatsApp..." : "Solicitar Orçamento pelo WhatsApp"} <MessageCircle className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Contact Info & Direct Channels (Col-1) */}
        <div className="space-y-8">
          {/* WhatsApp Direct Card */}
          <div className="bg-gradient-to-br from-[#0B4EA2] to-[#073B7A] rounded-3xl p-6 text-white shadow-premium space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] block">
              Atendimento Imediato
            </span>
            <h3 className="text-xl font-bold">Prefere Falar no WhatsApp?</h3>
            <p className="text-xs text-gray-100 font-light leading-relaxed">
              Nossa equipe de plantão está pronta para conversar diretamente com você sobre itinerários e tirar dúvidas em tempo real.
            </p>
            <a
              href={`https://wa.me/${salesWhatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 shadow transition-all"
            >
              <MessageCircle className="w-4 h-4" /> Iniciar Conversa
            </a>
          </div>

          {/* Direct Phone & Email List */}
          <div className="bg-white rounded-3xl p-8 shadow-premium border border-gray-100 space-y-6">
            <h4 className="font-bold text-base text-[#263238]">Canais Oficiais de Contato</h4>

            <div className="space-y-4 text-left text-xs text-[#37474F]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#263238] block">Central Telefônica:</span>
                  <span>+20 2 3771 5511 / +20 1227 011 900</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#263238] block">WhatsApp de Vendas:</span>
                  <span>+55 85 9904-7787</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#263238] block">Horário de Funcionamento:</span>
                  <span>Segunda a Sábado: 09h00 às 18h00</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#263238] block">E-mail de Atendimento:</span>
                  <span className="leading-relaxed">
                    Para sua segurança e agilidade, utilize o formulário de orçamento ao lado.
                    Responderemos diretamente no seu e-mail.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Secure mini contact form backed by Django and Google reCAPTCHA v2. */}
          <div className="bg-white rounded-3xl p-8 shadow-premium border border-gray-100">
            <h4 className="font-bold text-base text-[#263238]">Envie uma Mensagem</h4>
            <p className="mt-1 text-xs leading-relaxed text-[#546E7A]">
              Deixe seus dados para falar com nossa equipe.
            </p>

            {recaptchaConfig.site_key && <Script src="https://www.google.com/recaptcha/api.js" strategy="afterInteractive" />}
            <form onSubmit={handleMiniSubmit} className="mt-5 space-y-4" aria-describedby="mini-contact-status">
              <div>
                <label htmlFor="mini-contact-name" className="mb-1.5 block text-xs font-bold text-[#263238]">Nome Completo</label>
                <input id="mini-contact-name" type="text" required value={miniForm.name} onChange={event => setMiniForm({ ...miniForm, name: event.target.value })} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#0B4EA2]" />
              </div>
              <div>
                <label htmlFor="mini-contact-email" className="mb-1.5 block text-xs font-bold text-[#263238]">E-mail</label>
                <input id="mini-contact-email" type="email" required value={miniForm.email} onChange={event => setMiniForm({ ...miniForm, email: event.target.value })} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#0B4EA2]" />
              </div>
              <div>
                <label htmlFor="mini-contact-message" className="mb-1.5 block text-xs font-bold text-[#263238]">Mensagem</label>
                <textarea id="mini-contact-message" rows={3} required minLength={10} value={miniForm.message} onChange={event => setMiniForm({ ...miniForm, message: event.target.value })} className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm outline-none focus:border-[#0B4EA2]" />
              </div>
              {recaptchaConfig.enabled ? (
                <div
                  className="g-recaptcha min-h-[78px] overflow-hidden"
                  data-sitekey={recaptchaConfig.site_key}
                  data-callback="girassolRecaptchaVerified"
                  data-expired-callback="girassolRecaptchaExpired"
                />
              ) : (
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  O envio seguro aguarda a ativação das chaves Google reCAPTCHA no servidor.
                </div>
              )}
              {miniMessage && <p id="mini-contact-status" role="status" className={`text-xs ${miniStatus === 'success' ? 'text-emerald-700' : 'text-red-600'}`}>{miniMessage}</p>}
              <button type="submit" disabled={!recaptchaConfig.enabled || miniStatus === 'sending'} className="w-full rounded-xl bg-[#F59E0B] py-3.5 text-sm font-bold text-[#082F5B] disabled:cursor-not-allowed disabled:opacity-60">
                {miniStatus === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* 3. Global Offices Grid */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h3 className="text-2xl font-bold text-[#263238]">Nossas Bases Operacionais</h3>
          <p className="text-xs text-[#37474F] mt-1">Escritórios próprios e parceiros do Grupo Girassol para garantir sua segurança.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {MOCK_OFFICES.map((off, idx) => {
            const contactNumbers = getOfficeContactNumbers(off.phone, off.whatsapp);
            const centersFiveCardGrid = MOCK_OFFICES.length === 5 && idx === 3;

            return (
              <div key={idx} className={`bg-white p-6 rounded-2xl shadow-premium border border-gray-100 space-y-3 lg:col-span-2 ${centersFiveCardGrid ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0B4EA2]" />
                  <h4 className="font-bold text-sm text-[#263238]">{off.city}</h4>
                </div>
                <p className="text-xs text-[#37474F] leading-relaxed whitespace-pre-line">{off.address}</p>
                {contactNumbers.length > 0 && (
                  <div className="space-y-2">
                    {contactNumbers.map(number => (
                      <div key={number} className="flex items-center gap-2 text-xs font-semibold text-[#263238]">
                        <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                        <span>{number}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
