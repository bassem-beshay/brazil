"use client";

import Image from 'next/image';
import {
  BadgeCheck,
  BusFront,
  CheckCircle2,
  Compass,
  Globe2,
  Heart,
  MapPin,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const advantages = [
  {
    title: 'Operação Própria e Sem Intermediários',
    text: 'Compre direto da operadora. Criamos, vendemos e operamos nossos próprios roteiros, garantindo controle e transparência em cada etapa.',
  },
  {
    title: 'Especialistas nos Melhores Destinos',
    text: 'Tenha o suporte de quem domina a operação no Egito, Jordânia, Dubai, Emirados Árabes, Omã, Turquia, Marrocos, Índia, Vietnã e Tailândia.',
  },
  {
    title: 'Atendimento no Seu Idioma',
    text: 'Viaje com comunicação clara. Atendimento em português no Egito, Jordânia e Dubai; e em espanhol ou inglês nos demais destinos.',
  },
  {
    title: 'Roteiros Personalizados',
    text: 'Crie a viagem dos seus sonhos. Avaliamos e desenhamos experiências sob medida para você, sempre que a logística e o tipo de viagem permitirem.',
  },
  {
    title: 'Suporte Completo',
    text: 'Conte com nossa assistência desde o planejamento até o seu retorno, para que você viaje com total tranquilidade.',
  },
  {
    title: 'Credibilidade e Experiência',
    text: 'Sinta a segurança de contar com sócios diretores experientes, que conhecem pessoalmente cada detalhe dos destinos.',
  },
  {
    title: 'Valores Justos e Boa Qualidade',
    text: 'Desfrute do melhor custo-benefício, com valores adequados dentro de um padrão de alta qualidade e conforto.',
  },
  {
    title: 'Hospedagem Padrão de Excelência',
    text: 'Hospede-se exclusivamente em hotéis 4 e 5 estrelas (normal, superior, standard e luxo). A única exceção são regiões remotas ou montanhosas, onde garantimos a melhor opção disponível.',
  },
  {
    title: 'Facilidades Financeiras',
    text: 'Organize suas finanças com planos de parcelamento sem juros e descontos para pagamento integral. Os prazos são flexíveis e se ajustam conforme a antecedência da sua viagem.',
  },
  {
    title: 'Segurança Contratual',
    text: 'Formalize sua viagem conosco. Emitimos um contrato oficial para registrar tudo o que foi acordado, protegendo você juridicamente.',
  },
  {
    title: 'Transparência Total',
    text: 'Tenha clareza absoluta. Seu contrato detalha todas as condições do pacote, informações financeiras e a política de devolução, sem letras miúdas.',
  },
  {
    title: 'Guias Exclusivos',
    text: 'Seja acompanhado por guias turísticos exclusivos, que trabalham pautados na filosofia e nos valores dos nossos serviços.',
  },
  {
    title: 'Vantagens Exclusivas',
    text: 'Acumule pontos de descontos promocionais para usar na sua próxima viagem.',
  },
  {
    title: 'Responsabilidade Social',
    text: 'Contribua para a construção dos nossos projetos de Responsabilidade Social.',
  },
];

const travelTypes = [
  {
    title: 'Pacotes Completos (Com Aéreo)',
    text: 'A comodidade de ter a viagem inteira resolvida em um só lugar. Nossos pacotes completos incluem passagens aéreas internacionais, hospedagem, traslados e roteiros operados diretamente por nós, com total segurança.',
    icon: Plane,
  },
  {
    title: 'Pacotes Terrestres (Sem Aéreo)',
    text: 'Ideais para quem prefere emitir as próprias passagens ou já está no destino. Incluem a hospedagem, os traslados e toda a operação terrestre do seu roteiro, com a mesma qualidade e suporte da nossa equipe.',
    icon: BusFront,
  },
  {
    title: 'Viagens Multidestinos',
    text: 'Para quem quer explorar mais de um lugar na mesma viagem (como Egito e Jordânia, Dubai e Omã, ou Turquia e Grécia). Organizamos toda a logística integrada, voos internos e conexões, para você só se preocupar em aproveitar.',
    icon: Globe2,
  },
  {
    title: 'Pacotes de Um Destino (Single)',
    text: 'Focados em proporcionar uma imersão profunda em um único país ou cidade. Roteiros otimizados, com tempo de qualidade para conhecer cada detalhe, seja em viagens curtas de 1 a 7 dias ou em estadias prolongadas.',
    icon: MapPin,
  },
  {
    title: 'Viagens Temáticas Especiais',
    text: 'Viagens em grupo de caráter temático, com datas pré-fixadas, abordando temas específicos dentro da diversidade das lendas e mitos da Mitologia Egípcia. Especialmente concebida por profissionais da Egiptologia e da Psicologia dos mitos e lendas da humanidade, além de viagens culturais, de relaxamento e de mergulho (como Sharm El Sheikh e Hurghada).',
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      <section className="relative isolate flex min-h-[500px] items-center justify-center overflow-hidden">
        <Image
          src="/site-assets/cc25b2eb94a7e175.png"
          alt="Pirâmides do Egito ao pôr do sol"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031B34]/65 via-[#082F5B]/75 to-[#031B34]/90" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center text-white">
          <Image
            src="/brand/girassol-brasil-transparent.png"
            alt="Girassol Brasil Viagens e Turismo"
            width={1322}
            height={784}
            priority
            className="mx-auto mb-7 h-auto w-56 drop-shadow-xl sm:w-72"
          />
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#FBBF24] sm:text-sm">
            Sobre nós
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Sua próxima grande viagem começa aqui.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Criamos, operamos e acompanhamos viagens internacionais com experiência, segurança e cuidado em cada detalhe.
          </p>
          <div className="mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold text-white/90 backdrop-blur-md sm:rounded-full">
            <BadgeCheck className="h-4 w-4 shrink-0 text-[#FBBF24]" />
            <span>Operadora e agência com CNPJ</span>
            <span className="hidden text-white/45 sm:inline">•</span>
            <span>Cadastur</span>
            <span className="hidden text-white/45 sm:inline">•</span>
            <span>Membro da ABAV</span>
          </div>
        </div>
      </section>

      <section className="relative z-20 mx-auto -mt-10 max-w-6xl px-5 sm:px-6">
        <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-premium sm:p-12">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#0B4EA2]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#0B4EA2]">
            <Compass className="h-4 w-4" /> Sobre nós
          </div>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
            <div className="space-y-5 text-left text-sm leading-relaxed text-[#546E7A] sm:text-base">
              <p>
                A <strong className="text-[#263238]">GIRASSOL BRASIL VIAGENS E TURISMO</strong> é uma <strong className="text-[#263238]">operadora e agência de viagens</strong> dedicada a vender, organizar e operar viagens internacionais para diversos destinos. Fundada em <strong className="text-[#263238]">2013, em Fortaleza – CE</strong>, a empresa integra o <strong className="text-[#263238]">Grupo Girassol</strong>, do qual também fazem parte a <strong className="text-[#263238]">Girasol Egypt Travel</strong>, sediada no Cairo, Egito, e as plataformas <strong className="text-[#263238]">Descobrir Egito Viagens</strong>, especialista em roteiros ao Egito, e <strong className="text-[#263238]">VPE Viaggi</strong>, especialista no mercado italiano.
              </p>
              <p>
                Com o prazer de apresentar um diversificado menu de opções de roteiros, buscamos melhor servi-lo e colocar ao seu alcance variadas alternativas de escolha. Esteja à vontade para selecionar o que melhor lhe convier.
              </p>
              <p>
                Diferentemente de uma agência que apenas intermedia a venda de pacotes de outras empresas, <strong className="text-[#263238]">nós somos operadora</strong>: vendemos roteiros e pacotes próprios, comercializados diretamente por nós. Assim, o cliente compra de nós, e nós trabalhamos com fornecedores estrangeiros nos destinos que oferecemos, garantindo maior controle sobre a operação, transparência e qualidade em cada etapa da viagem.
              </p>
              <p>
                Além disso, você mesmo(a) pode criar a sua viagem, escolher o destino que preferir e nos enviar o roteiro desejado. Dentro dos pacotes que vendemos, atuamos também na modalidade personalizada: revisamos sua solicitação, oferecemos as consultorias adequadas e avaliamos a viabilidade operacional e os detalhes da realização da viagem, para que tudo transcorra com segurança e excelência.
              </p>
            </div>
            <Image
              src="/brand/girassol-group.png"
              alt="Grupo Girassol Brasil e Egito"
              width={1318}
              height={726}
              className="h-auto w-full rounded-2xl border border-gray-100 bg-white shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-6">
        <article className="rounded-3xl border border-gray-100 bg-white p-7 shadow-premium sm:p-10">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B4EA2]/10 text-[#0B4EA2]">
              <Heart className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#263238]">Sobre Nossos Valores</h2>
              <p className="mt-1 text-sm text-[#546E7A]">Os princípios que orientam cada viagem que operamos.</p>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <li className="rounded-2xl border border-[#0B4EA2]/10 bg-[#F8FBFF] p-6 text-sm leading-relaxed text-[#546E7A]">
              Na <strong className="text-[#263238]">GIRASSOL BRASIL VIAGENS E TURISMO</strong>, acreditamos em um turismo diferenciado e acessível a todos. Buscamos incansavelmente a satisfação de nossos clientes em cada viagem, pautados por propósitos elevados de qualidade e excelência. Utilizamos esses princípios como o verdadeiro norte para a execução dos nossos serviços.
            </li>
            <li className="rounded-2xl border border-[#0B4EA2]/10 bg-[#F8FBFF] p-6 text-sm leading-relaxed text-[#546E7A]">
              Estamos aqui para viabilizar a sua viagem com ótimos valores, zelando com extremo rigor pela qualidade e pelos detalhes operacionais. Nosso trabalho é guiado por quatro pilares fundamentais: <strong className="text-[#0B4EA2]">RESPEITO, CUIDADO, DEDICAÇÃO E ÉTICA.</strong>
            </li>
            <li className="rounded-2xl border border-[#F59E0B]/15 bg-[#FFFBF3] p-6 text-sm leading-relaxed text-[#546E7A]">
              Nossa operação caminha lado a lado com a nossa filosofia de <strong className="text-[#D97706]">AMOR e CUIDADO</strong>. Cuidamos de você, do seu companheiro(a) de jornada, da sua família, do seu grupo, da sua empresa e de qualquer necessidade que envolva o seu viajar.
            </li>
            <li className="rounded-2xl border border-[#F59E0B]/15 bg-[#FFFBF3] p-6 text-sm leading-relaxed text-[#546E7A]">
              Compreendemos que atravessar fronteiras, abrir novos espaços e ir além é um momento revestido de grandes expectativas, sonhos e desejos. Por isso, proporcionamos a você uma bela e inesquecível viagem, aliada sempre à proposta de um <strong className="text-[#263238]">Turismo Consciente, ético e democrático</strong>, onde cada detalhe é pensado para transformar o seu sonho em realidade.
            </li>
          </ul>
        </article>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-5 sm:px-6">
        <article className="rounded-3xl border border-gray-100 bg-white p-7 shadow-premium sm:p-10">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#D97706]">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#263238]">Sobre Nossas Vantagens</h2>
              <p className="mt-1 text-sm text-[#546E7A]">Viajando com a GIRASSOL BRASIL VIAGENS E TURISMO...</p>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
            {advantages.map((advantage) => (
              <li key={advantage.title} className="flex gap-3 rounded-2xl border border-gray-100 bg-[#FCFCFD] p-5 text-sm leading-relaxed text-[#546E7A]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4EA2]" />
                <p><strong className="text-[#263238]">{advantage.title}:</strong> {advantage.text}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#082F5B] to-[#0B4EA2] p-8 text-white sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F59E0B]/15 blur-2xl" />
          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold">GIRASSOL BRASIL VIAGENS E TURISMO</h2>
              <div className="mt-6 max-w-4xl space-y-4 text-left text-sm leading-relaxed text-blue-50/90 sm:text-base">
                <p>
                  Fundada em 2013 em Fortaleza (CE), fazemos parte do <strong className="text-white">GRUPO GIRASSOL</strong> (Brasil e Egito), integrando a Girasol Egypt Travel, Descobrir Egito Viagens e VPE Viaggi.
                </p>
                <p>
                  Somos uma <strong className="text-white">operadora e agência com CNPJ, cadastrada no Cadastur e membro da ABAV</strong>. Nosso grande diferencial é a venda direta: criamos, operamos e vendemos nossos próprios roteiros e pacotes internacionais, trabalhando lado a lado com fornecedores estrangeiros. Tudo isso com o suporte de uma equipe que revisa e dá a consultoria certa para a sua viagem, seja ela de lazer ou personalizada. Escolha o seu próximo destino com quem domina a operação.
                </p>
              </div>
            </div>
            <div className="hidden items-center gap-3 lg:flex" aria-hidden="true">
              {[Plane, Globe2, Compass].map((Icon, index) => (
                <span key={index} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                  <Icon className="h-6 w-6 text-[#FBBF24]" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-6">
        <div className="mb-9 text-center">
          <h2 className="text-3xl font-bold text-[#263238]">Nossos Tipos de Pacotes e Roteiros</h2>
          <p className="mt-3 text-sm italic text-[#546E7A] sm:text-base">Da logística completa à personalização, operamos a sua viagem.</p>
        </div>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {travelTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <article key={type.title} className={`${index === travelTypes.length - 1 ? 'md:col-span-2' : ''} rounded-3xl border border-gray-100 bg-white p-7 shadow-premium sm:p-8`}>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B4EA2]/10 text-[#0B4EA2]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0B4EA2]">{type.title}</h3>
                <p className="mt-3 text-left text-sm leading-relaxed text-[#546E7A]">{type.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5 text-center sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#0B4EA2] to-[#F59E0B] p-9 text-white sm:p-14">
          <h2 className="text-3xl font-bold">Pronto para Planejar Sua Próxima Viagem?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/90 sm:text-base">Conte-nos o destino dos seus sonhos e cuidaremos dos detalhes.</p>
          <a
            href="https://wa.me/5585999948137"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-9 py-4 text-base font-bold text-white shadow-xl transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/60"
          >
            <MessageCircle className="h-5 w-5" />
            Falar com um especialista no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
