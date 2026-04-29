"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import { Award, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="noise"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Serviços",
          id: "servicos",
        },
        {
          name: "Sobre",
          id: "sobre",
        },
        {
          name: "Contato",
          id: "contato",
        },
      ]}
      brandName="Dc Recargas e Informática"
      button={{
        text: "WhatsApp",
        href: "https://wa.me/5537991086767",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Assistência Técnica em Informática em Nova Serrana"
      description="Manutenção, formatação e limpeza de computadores com rapidez e segurança. Sua tecnologia em boas mãos."
      testimonials={[
        {
          name: "João Silva",
          handle: "@joao",
          testimonial: "Excelente serviço! Resolveram meu computador em horas.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/image-woman-office-saleswoman-working-with-laptop-sitting-workplace-with-computer_1258-195367.jpg",
        },
        {
          name: "Maria Oliveira",
          handle: "@maria",
          testimonial: "Profissionais de extrema confiança. Meu notebook ficou novo.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-young-businesswoman-digital-nomad-posing-her-office-wearing-casual-clothes_1258-195337.jpg",
        },
        {
          name: "Carlos Souza",
          handle: "@carlos",
          testimonial: "Preço justo e atendimento muito rápido. Recomendo a todos.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-working-office-sitting-table-with-laptop-girl-programmer-coding-coworking_1258-195359.jpg",
        },
        {
          name: "Fernanda Lima",
          handle: "@fernanda",
          testimonial: "Ótima assistência. Resolveu meu problema com o sistema rapidamente.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-professional-saleswoman-businesswoman-suit-sitting-office-her-company_1258-194574.jpg",
        },
        {
          name: "Ricardo Alves",
          handle: "@ricardo",
          testimonial: "Atendimento nota 10. Muito atenciosos com o cliente.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-resting-chair-office_23-2148056186.jpg",
        },
      ]}
      buttons={[
        {
          text: "Falar no WhatsApp",
          href: "https://wa.me/5537991086767",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/senior-manager-office-working-computer_1303-19013.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/sitting-black-chair-polygraph-examiner-works-office-with-his-lie-detector-s-equipment_146671-17240.jpg",
          alt: "Cliente satisfeito",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handicapped-disabled-operator-sitting-wheelchair-making-telemarketing-business-office-immobilized-disabled-paralysed-freelancer-working-financial-corporate-building-using-heatset_482257-12923.jpg",
          alt: "Cliente satisfeito",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serious-grey-haired-businessman-making-call-cell-phone-while-using-computer-workplace-office-front-view-communication-multitasking-concept_74855-11984.jpg",
          alt: "Cliente satisfeito",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-analyzing-performance-metrics-his-computer-workplace_482257-122613.jpg",
          alt: "Cliente satisfeito",
        },
        {
          src: "http://img.b2bpic.net/free-photo/image-woman-office-saleswoman-working-with-laptop-sitting-workplace-with-computer_1258-195367.jpg",
          alt: "Cliente satisfeito",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Manutenção Rápida",
        },
        {
          type: "text",
          text: "Qualidade Garantida",
        },
        {
          type: "text",
          text: "Formatação Segura",
        },
        {
          type: "text",
          text: "Assistência Técnica",
        },
        {
          type: "text",
          text: "Preço Justo",
        },
      ]}
    />
  </div>

  <div id="beneficios" data-section="beneficios">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "Rápido",
          title: "Atendimento",
          description: "Prioridade na sua urgência.",
          icon: Zap,
        },
        {
          id: "m2",
          value: "Seguro",
          title: "Confiança",
          description: "Dados protegidos e serviço técnico.",
          icon: ShieldCheck,
        },
        {
          id: "m3",
          value: "Justo",
          title: "Preço",
          description: "Melhor custo-benefício de Nova Serrana.",
          icon: Award,
        },
      ]}
      title="Por que nos escolher?"
      description="Compromisso total com o seu equipamento."
    />
  </div>

  <div id="servicos" data-section="servicos">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Manutenção e Limpeza",
          description: "Limpeza técnica interna e preventiva para evitar superaquecimento.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-working_23-2148836085.jpg",
        },
        {
          title: "Upgrades e Otimização",
          description: "Formatação, instalação de SSD e mais memória para seu PC voar.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-technician-repairing-computer-circuit-board_23-2147922193.jpg",
        },
        {
          title: "Instalação de Câmeras",
          description: "Segurança monitorada com instalação profissional.",
          imageSrc: "http://img.b2bpic.net/free-photo/team-leader-overseeing-diverse-operators-delivery-call-center-office_482257-105104.jpg",
        },
      ]}
      title="Nossos Serviços"
      description="Soluções completas para informática e segurança."
    />
  </div>

  <div id="sobre" data-section="sobre">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Compromisso e Qualidade",
        },
      ]}
    />
  </div>

  <div id="contato" data-section="contato">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Entre em contato conosco"
      description="Localizados na Av. José João Rodrigues, 480 – Santa Clara, Nova Serrana."
      inputs={[
        {
          name: "nome",
          type: "text",
          placeholder: "Seu Nome",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Seu WhatsApp",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/square-front-modern-office-buildings_1359-869.jpg"
      buttonText="Enviar Mensagem"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navegação",
          items: [
            {
              label: "Início",
              href: "#hero",
            },
            {
              label: "Serviços",
              href: "#servicos",
            },
          ],
        },
        {
          title: "Contato",
          items: [
            {
              label: "(37) 99108-6767",
              href: "https://wa.me/5537991086767",
            },
            {
              label: "Av. José João Rodrigues, 480",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Dc Recargas e Informática"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
