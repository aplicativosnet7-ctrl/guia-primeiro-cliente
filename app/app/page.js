"use client";

import { useState } from "react";
import styles from "./page.module.css";

const steps = [
  {
    number: "01",
    title: "Entenda a profissão",
    description: "Descubra o que faz um gestor de tráfego e como ajudar empresas locais."
  },
  {
    number: "02",
    title: "Escolha seu nicho",
    description: "Aprenda a identificar segmentos de negócios com oportunidades."
  },
  {
    number: "03",
    title: "Encontre oportunidades",
    description: "Saiba como localizar empresas que precisam melhorar sua presença digital."
  },
  {
    number: "04",
    title: "Analise a presença digital",
    description: "Identifique oportunidades no Google, Instagram e outros canais."
  },
  {
    number: "05",
    title: "Comece a agir",
    description: "Aprenda a organizar sua prospecção e iniciar conversas profissionais."
  }
];

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
const [feedback, setFeedback] = useState("");
const [isSuccess, setIsSuccess] = useState(false);
const [marketingConsent, setMarketingConsent] = useState(false);

async function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  setIsSubmitting(true);
  setFeedback("");

  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  name: formData.get("name"),
  email: formData.get("email"),
  marketing_consent: marketingConsent,
}),
    });

    const result = await response.json();

    if (!response.ok) {
  throw new Error(result.error || "Não foi possível realizar o cadastro.");
}

// Registra o Lead somente após cadastro confirmado e consentimento.
if (
  localStorage.getItem("walesson-cookie-consent") === "accepted" &&
  typeof window.fbq === "function"
) {
  window.fbq("track", "Lead");
}

setIsSuccess(true);
form.reset();
  } catch (error) {
    setFeedback(error.message || "Erro ao realizar cadastro. Tente novamente.");
  } finally {
    setIsSubmitting(false);
  }
}
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <a href="#" className={styles.brand}>
          FORMAÇÃO <span>GESTOR LOCAL</span>
        </a>
        <a href="#cadastro" className={styles.headerButton}>
          QUERO MEU GUIA
        </a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            MATERIAL GRATUITO · PARA INICIANTES
          </span>

          <h1>
            Do zero ao
            <span> primeiro cliente.</span>
          </h1>

          <p className={styles.heroDescription}>
            Um guia prático para quem deseja começar no marketing digital,
            encontrar oportunidades em negócios locais e dar os primeiros
            passos como gestor de tráfego.
          </p>

          <a href="#cadastro" className={styles.primaryButton}>
            QUERO RECEBER MEU E-BOOK
            <span>→</span>
          </a>

          <div className={styles.trust}>
            <span>✓ 100% gratuito</span>
            <span>✓ Conteúdo prático</span>
            <span>✓ Acesso por e-mail</span>
          </div>
        </div>



        <div className={styles.bookArea}>
          <div className={styles.bookGlow}></div>

          <div className={styles.deviceScene}>
            {/* Tablet */}
            <div className={styles.tablet}>
              <div className={styles.tabletScreen}>
                <span className={styles.deviceEyebrow}>GUIA GRATUITO · FORMAÇÃO GESTOR LOCAL</span>
                <h3>Do Zero<br />ao Primeiro<br /><strong>Cliente</strong></h3>
                <div className={styles.deviceLine}></div>
                <p>Guia prático de marketing digital para negócios locais.</p>
                <div className={styles.miniDashboard}>
                  <div className={styles.dashboardTop}></div>
                  <div className={styles.dashboardStats}>
                    <span>Contatos</span>
                    <span>Avaliações ★★★★★</span>
                  </div>
                  <div className={styles.dashboardChart}>
                    <i></i><i></i><i></i><i></i><i></i>
                  </div>
                </div>
                <span className={styles.deviceFooter}>Nicho · Prospecção · Diagnóstico</span>
              </div>
            </div>

            {/* Notebook */}
            <div className={styles.laptop}>
              <div className={styles.laptopCamera}></div>
              <div className={styles.laptopScreen}>
                <div className={styles.screenBorder}>
                  <span className={styles.deviceEyebrow}>GUIA GRATUITO · FORMAÇÃO GESTOR LOCAL</span>
                  <h3>Do Zero<br />ao Primeiro<br /><strong>Cliente</strong></h3>
                  <div className={styles.deviceLine}></div>
                  <p>Guia prático de marketing digital para negócios locais.</p>
                  <div className={styles.laptopDashboard}>
                    <div className={styles.dashboardTop}></div>
                    <div className={styles.dashboardStats}>
                      <span>Contatos</span>
                      <span>Avaliações ★★★★★</span>
                      <span>Rotas no mapa</span>
                    </div>
                    <div className={styles.chartArea}>
                      <i></i><i></i><i></i><i></i><i></i><i></i>
                    </div>
                  </div>
                  <span className={styles.deviceFooter}>Nicho · Prospecção · Diagnóstico · Abordagem</span>
                </div>
              </div>
              <div className={styles.laptopBase}></div>
            </div>

            {/* Celular */}
            <div className={styles.phone}>
              <div className={styles.phoneCamera}></div>
              <div className={styles.phoneScreen}>
                <span className={styles.deviceEyebrow}>GUIA GRATUITO</span>
                <h3>Do Zero<br />ao Primeiro<br /><strong>Cliente</strong></h3>
                <div className={styles.deviceLine}></div>
                <p>Marketing digital para negócios locais.</p>
                <div className={styles.phoneDashboard}>
                  <div className={styles.dashboardTop}></div>
                  <div className={styles.chartArea}>
                    <i></i><i></i><i></i><i></i>
                  </div>
                  <span>WhatsApp</span>
                </div>
                <span className={styles.deviceFooter}>Nicho · Prospecção</span>
              </div>
            </div>
          </div>




          <span className={styles.bookCaption}>
            SEU PRIMEIRO PASSO COMEÇA AQUI
          </span>
        </div>
              </section>


      <section className={styles.intro}>
        <span className={styles.sectionLabel}>SEU PONTO DE PARTIDA</span>
        <h2>
          Quer começar no marketing digital,
          <span> mas não sabe por onde começar?</span>
        </h2>
        <p>
          Você não precisa saber tudo para dar o primeiro passo.
          Este guia apresenta um caminho organizado para entender a profissão,
          encontrar empresas e começar a construir sua atuação profissional.
        </p>
      </section>

      <section className={styles.benefits}>
        <div className={styles.benefitHeading}>
          <span className={styles.sectionLabel}>O QUE VOCÊ VAI APRENDER</span>
          <h2>Cinco passos para sair da teoria e começar a agir.</h2>
        </div>

        <div className={styles.steps}>
          {steps.map((step) => (
            <article className={styles.step} key={step.number}>
              <span className={styles.stepNumber}>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.highlight}>
        <span className={styles.sectionLabel}>FEITO PARA QUEM ESTÁ COMEÇANDO</span>
        <h2>Conhecimento que você pode colocar em prática.</h2>
        <p>
          Um material desenvolvido para ajudar você a entender o mercado,
          identificar oportunidades e dar seus primeiros passos com mais clareza.
        </p>
      </section>


      <section className={styles.audience}>
        <div>
          <span className={styles.sectionLabel}>ESTE GUIA É PARA VOCÊ</span>
          <h2>Se você deseja começar, este é o seu lugar.</h2>
        </div>

        <ul>
          <li>Quem está começando do zero na gestão de tráfego.</li>
          <li>Quem estuda marketing digital, mas ainda não sabe como encontrar clientes.</li>
          <li>Quem deseja trabalhar com empresas e negócios locais.</li>
          <li>Quem precisa de direção para transformar conhecimento em ação.</li>
        </ul>
      </section>


      <section className={styles.signup} id="cadastro">
        <div className={styles.signupContent}>
          <span className={styles.sectionLabel}>ACESSO GRATUITO</span>
          <h2>Receba o guia diretamente no seu e-mail.</h2>
          <p>
            Preencha seus dados e receba o link para acessar o material
            completo Do Zero ao Primeiro Cliente.
          </p>
        </div>

        <div className={styles.formCard}>
          <div className={styles.formIcon}>✉</div>
          <h3>Seu próximo passo começa aqui.</h3>
          <p>Cadastre-se para receber seu material gratuito.</p>

{!isSuccess ? (
  <form className={styles.form} onSubmit={handleSubmit}>
  <label htmlFor="name">Seu nome</label>
  <input
    id="name"
    name="name"
    type="text"
    placeholder="Digite seu nome"
    required
    minLength={2}
    maxLength={100}
  />

<label htmlFor="email">Seu melhor e-mail</label>
<input
  id="email"
  name="email"
  type="email"
  placeholder="voce@email.com"
  required
  maxLength={254}
/>

<label className={styles.consentLabel}>
  <input
    type="checkbox"
    checked={marketingConsent}
    onChange={(event) => setMarketingConsent(event.target.checked)}
  />
  <span>
    Quero receber por e-mail conteúdos, dicas e novidades sobre gestão
    de negócios locais. Sei que posso cancelar minha inscrição a
    qualquer momento.
  </span>
</label>
<button type="submit" disabled={isSubmitting}>
  {isSubmitting ? "ENVIANDO..." : "QUERO RECEBER MEU GUIA"}
  </button>
  <small aria-live="polite">
    {feedback ||
      "Preencha seus dados para solicitar gratuitamente o material."}
  </small>
</form>
) : (
  <div className={styles.successMessage} role="status" aria-live="polite">
    <span className={styles.successIcon}>✓</span>
    <h3>SEU GUIA FOI ENVIADO PARA O E-MAIL INFORMADO.</h3>
    <p>ABRA SUA CAIXA DE ENTRADA E FAÇA O DOWNLOAD DO MATERIAL.</p>
  </div>
)}
        </div>
      </section>

      <section className={styles.faq}>
        <span className={styles.sectionLabel}>AINDA TEM DÚVIDAS?</span>
        <h2>Perguntas frequentes</h2>
        <details>
          <summary>O e-book é realmente gratuito?</summary>
          <p>Sim. O guia será disponibilizado gratuitamente, sem cobrança pelo acesso.</p>
        </details>
        <details>
          <summary>Preciso ter experiência em marketing digital?</summary>
          <p>Não. O material foi desenvolvido para quem está dando os primeiros passos.</p>
        </details>

        <details>
          <summary>O guia garante que vou conquistar meu primeiro cliente?</summary>
          <p>Não há garantia de resultados. O material apresenta orientações e um processo para ajudar você a começar.</p>
        </details>
        <details>
          <summary>Como vou receber o material?</summary>
          <p>Após a conclusão do cadastro, você receberá um e-mail com o link para acessar a página de download.</p>
        </details>
      </section>
      <footer className={styles.footer}>
        <a href="https://walesson.com.br" className={styles.footerBrand}>
          FORMAÇÃO GESTOR LOCAL
        </a>
        <p>© 2026 Formação Gestor Local. Todos os direitos reservados.</p>
        <a href="https://walesson.com.br">walesson.com.br</a>
      </footer>
    </main>
  );
}
