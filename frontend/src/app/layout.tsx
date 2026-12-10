import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import '@/styles/globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { SiteContentProvider } from '@/context/SiteContentContext';
import { getSiteContent } from '@/lib/siteContent';
import ObfuscatedEmailLink from '@/components/ObfuscatedEmailLink';
import { BadgeCheck, Facebook, Instagram, MapPin, Menu as MenuIcon, MessageCircle, Phone, Send } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Girassol Brasil Viagens e Turismo | Viagens pelo Mundo',
  description: 'Pacotes completos para Egito, Jordânia, Dubai, Oriente Médio, Índia, Tailândia e outros destinos, com segurança, conforto e atendimento personalizado.',
  openGraph: {
    title: 'Girassol Brasil Viagens e Turismo',
    description: 'Realizando sonhos, conectando destinos.',
    type: 'website',
    locale: 'pt_BR',
  },
};

export const dynamic = 'force-dynamic';

const navigation = [
  { href: '/', label: 'Início' },
  { href: '/destinations', label: 'Destinos' },
  { href: '/tours', label: 'Pacotes' },
  { href: '/about', label: 'Sobre Nós' },
  { href: '/faq', label: 'Perguntas Frequentes' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contato' },
];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const siteContent = await getSiteContent();

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }} className="bg-[#F8F9FA] text-[#263238] antialiased">
        <AuthProvider>
          <SiteContentProvider initialContent={siteContent}>
            <div className="bg-[#0B4EA2] text-white text-[11px] py-2 px-6 hidden md:block">
              <div className="max-w-7xl mx-auto grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 font-medium">
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  Membro da ABAV Nº 0177-CE
                </span>
                <span className="hidden lg:block truncate text-center">
                  OPERADORA BRASILEIRA ESPECIALISTA EM EGITO, JORDÂNIA, DUBAI, ORIENTE MÉDIO, ÍNDIA, TAILÂNDIA &amp; OUTROS DESTINOS
                </span>
                <a href="https://wa.me/5585999948137" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-white hover:text-[#F59E0B] transition-colors whitespace-nowrap">
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp: +55 85 99994-8137
                </a>
              </div>
            </div>

            <header className="sticky top-0 left-0 right-0 z-50 glass-effect shadow-premium border-b border-gray-100/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center gap-4">
                <Link href="/" className="group shrink-0" aria-label="Girassol Brasil Viagens e Turismo">
                  <Image
                    src="/brand/girassol-brasil-transparent.png"
                    alt="Girassol Brasil Viagens e Turismo"
                    width={1322}
                    height={784}
                    priority
                    className="h-16 sm:h-[4.25rem] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[#263238]">
                  {navigation.map((item) => (
                    <Link key={item.href} href={item.href} className="hover:text-[#0B4EA2] transition-colors py-2 whitespace-nowrap">
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="hidden lg:flex items-center">
                  <Link href="/contact" className="bg-gradient-to-r from-[#0B4EA2] to-[#F59E0B] hover:from-[#073B7A] hover:to-[#D97706] text-white font-semibold text-xs px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all whitespace-nowrap">
                    Pedir Orçamento
                  </Link>
                </div>

                <details className="lg:hidden relative">
                  <summary className="list-none cursor-pointer w-11 h-11 rounded-xl bg-[#0B4EA2] text-white flex items-center justify-center" aria-label="Abrir menu">
                    <MenuIcon className="w-5 h-5" />
                  </summary>
                  <nav className="absolute right-0 top-14 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 flex flex-col">
                    {navigation.map((item) => (
                      <Link key={item.href} href={item.href} className="px-4 py-3 text-sm font-semibold text-[#263238] hover:text-[#0B4EA2] hover:bg-blue-50 rounded-xl transition-colors">
                        {item.label}
                      </Link>
                    ))}
                    <Link href="/contact" className="mt-2 bg-[#F59E0B] text-[#082F5B] font-bold text-sm px-4 py-3 rounded-xl text-center">Pedir Orçamento</Link>
                  </nav>
                </details>
              </div>
            </header>

            <main className="min-h-screen">{children}</main>

            <footer className="bg-[#082F5B] text-white pt-20 pb-10 mt-24 border-t-4 border-[#F59E0B]">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                <div className="space-y-5 text-left">
                  <div className="inline-flex w-fit rounded-xl bg-white p-2">
                    <Image src="/brand/girassol-brasil-transparent.png" alt="Girassol Brasil Viagens e Turismo" width={1322} height={784} className="h-24 w-auto object-contain object-left" />
                  </div>
                  <p className="text-left text-sm leading-relaxed text-blue-100/80">
                    Operadora e agência brasileira especialista em viagens internacionais, com atendimento personalizado, segurança, conforto, amor e cuidado.
                  </p>
                </div>

                <div className="text-left">
                  <h2 className="font-semibold text-xs mb-5 text-[#F59E0B] uppercase tracking-wider">Navegação</h2>
                  <ul className="space-y-3 text-sm text-blue-100/80">
                    {navigation.map((item) => <li key={item.href}><Link href={item.href} className="hover:text-white transition-colors">{item.label}</Link></li>)}
                    <li><Link href="/privacy" className="hover:text-white transition-colors">Política de Privacidade</Link></li>
                    <li><Link href="/terms" className="hover:text-white transition-colors">Termos de Uso</Link></li>
                  </ul>
                </div>

                <div className="text-left">
                  <h2 className="font-semibold text-xs mb-5 text-[#F59E0B] uppercase tracking-wider">Somos membros de</h2>
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-3"><Image src="/brand/abav-0177-ce.jpg" alt="ABAV número 0177-CE" width={347} height={159} className="w-full h-24 object-contain" /></div>
                    <div className="bg-white rounded-xl p-3"><Image src="/brand/cadastur.jpg" alt="Cadastur — empresa credenciada" width={347} height={159} className="w-full h-24 object-contain" /></div>
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-blue-100/80">Integrantes do Grupo Girassol</p>
                      <div className="w-fit rounded-xl bg-white p-2">
                        <Image src="/brand/girassol-group.png" alt="Integrantes do Grupo Girassol" width={1318} height={726} className="h-16 w-auto max-w-full object-contain" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-left">
                  <h2 className="font-semibold text-xs mb-5 text-[#F59E0B] uppercase tracking-wider">Contato</h2>
                  <div className="space-y-4 text-sm text-blue-100/80">
                    <p className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" /> Av: António Sales 2187. Sala 806. Cep: 60.135-203. Dionísio Torres. Fortaleza - Ceará - Brasil.</p>
                    <a href="https://wa.me/5585999047787" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><Phone className="w-4 h-4 text-[#F59E0B]" /> +55 (85) 99904-7787</a>
                    <a href="https://wa.me/5585999948137" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><Phone className="w-4 h-4 text-[#F59E0B]" /> +55 (85) 99994-8137</a>
                    <ObfuscatedEmailLink />
                    <a href="https://wa.me/5585999948137" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><MessageCircle className="w-4 h-4 text-[#25D366]" /> Chat por WhatsApp</a>
                    <span aria-disabled="true" title="Telegram — Em breve" className="flex cursor-not-allowed items-center gap-2 text-blue-100/50">
                      <Send className="h-4 w-4 text-[#F59E0B]" />
                      Chat por Telegram <span className="text-[10px] font-semibold uppercase tracking-wide">Em breve</span>
                    </span>
                  </div>
                  <h3 className="font-semibold text-xs text-white mt-7 mb-3">Siga-nos nas redes sociais</h3>
                  <div className="flex gap-3">
                    <a href="https://www.instagram.com/girassolviagens/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-[#F59E0B] text-[#082F5B] flex items-center justify-center hover:scale-105 transition-transform"><Instagram className="w-5 h-5" /></a>
                    <a href="https://www.facebook.com/share/1AuRMxhyHX/?mibextid=LQQJ4d" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-[#0B4EA2] border border-white/30 text-white flex items-center justify-center hover:scale-105 transition-transform"><Facebook className="w-5 h-5" /></a>
                    <a href="https://wa.me/5585999948137" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform"><MessageCircle className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-6 border-t border-white/10 mt-14 pt-8 text-center text-xs text-blue-100/60">
                <p>&copy; 2026 Girassol Brasil Viagens e Turismo. Todos os direitos reservados. | CNPJ 17.215.361/0001-58 &bull; ABAV 0177-CE &bull; Cadastur: 17.215.361/0001-58</p>
              </div>
            </footer>
          </SiteContentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
