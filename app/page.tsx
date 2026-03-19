"use client";

function trackContactClick(type: "email" | "whatsapp") {
  if (typeof window === "undefined") {
    return;
  }

  const gtag = (window as Window & {
    gtag?: (...args: unknown[]) => void;
  }).gtag;

  if (!gtag) {
    return;
  }

  gtag("event", "contact_click", {
    contact_type: type,
    page_location: window.location.href,
  });
}

const services = [
  {
    title: "PhD support",
    description: "Application strategy, proposal feedback, supervisor outreach, and sharper research positioning.",
  },
  {
    title: "Data science interview prep",
    description: "Technical framing, case-study support, interview storytelling, and portfolio positioning.",
  },
  {
    title: "CV optimisation",
    description: "Sharper CVs and resumes for academic, research, and industry-facing applications.",
  },
  {
    title: "Research & thesis support",
    description: "Focused help on methodology, analysis, and turning complex work into clear communication.",
  },
];

const credentials = [
  "PhD-level experience across research, statistics, and machine learning",
  "Support for applicants, early-career researchers, and technical job seekers",
  "Strong grounding in neuroscience, ML, research communication, and career strategy",
  "Clear, practical feedback designed to create fast momentum",
];

const benefits = [
  {
    title: "Experienced technical support",
    description: "Advice grounded in real research and data science work, not generic career coaching.",
  },
  {
    title: "Personalised guidance",
    description: "Every conversation is focused on your exact materials, bottlenecks, and goals.",
  },
  {
    title: "Actionable outcomes",
    description: "You leave with a sharper strategy and concrete next steps you can use immediately.",
  },
];

const testimonials = [
  {
    quote:
      "The feedback was direct, specific, and actually useful. I left with a clearer story for my experience and what to improve next.",
    author: "Data science applicant",
  },
  {
    quote:
      "I got practical guidance on my application materials instead of generic advice. It changed how I presented my research.",
    author: "PhD candidate",
  },
];

const faqs = [
  {
    question: "Who is this for?",
    answer:
      "PhD applicants, researchers, graduates, and early-career data scientists who need focused expert input.",
  },
  {
    question: "How do I get started?",
    answer: "Send an email with your goals, current stage, and any relevant materials. You will get a reply with next steps.",
  },
  {
    question: "What should I include in my email?",
    answer: "Your CV, application materials, interview target, or a short description of the problem you want help with.",
  },
];

const contactEmail = "consultancy@evosolutioninfo.com";
const whatsappUrl = "https://wa.me/447492806106";
const whatsappLabel = "WhatsApp: +44 7492 806106";

export default function HomePage() {
  return (
    <main className="pb-20">
      <section className="bg-gradient-to-b from-[#0d47a1] to-[#1976d2] text-white">
        <div className="container-shell relative py-6">
          <nav className="flex justify-center gap-6 text-sm font-semibold md:justify-end">
            <a href="#services" className="transition hover:text-orange-200">
              Services
            </a>
            <a href="#about" className="transition hover:text-orange-200">
              About
            </a>
            <a href="#contact" className="transition hover:text-orange-200">
              Contact
            </a>
          </nav>
          <div className="px-2 pb-20 pt-16 text-center md:pb-28 md:pt-20">
            <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
              Clear expert support for PhD applications, research communication, data science interviews, and CV strategy.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-50">
              Evosolutions helps students, researchers, and technical candidates present themselves better, communicate
              their work clearly, and move forward with more confidence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${contactEmail}?subject=Consulting enquiry`}
                onClick={() => trackContactClick("email")}
                className="inline-flex items-center justify-center rounded-md bg-[#ff9800] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#fb8c00]"
              >
                Email now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackContactClick("whatsapp")}
                className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5d]"
              >
                WhatsApp
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-md bg-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Explore services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="container-shell py-16">
        <h2 className="text-center text-3xl font-semibold text-[#0d47a1] md:text-4xl">Services</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="rounded-xl bg-white p-6 text-center shadow-soft">
              <h3 className="text-xl font-semibold text-[#1976d2]">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="container-shell py-6">
        <div className="rounded-[1.5rem] bg-white p-8 shadow-soft md:p-10">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
            <div>
              <h2 className="text-3xl font-semibold text-[#1976d2]">About Evosolutions</h2>
              <p className="mt-4 text-base leading-8 text-slate-700">
                Evosolutions supports students, researchers, and technical candidates who need clear, credible help
                with high-stakes academic and career decisions.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-700">
                The approach is simple and practical: identify the bottleneck, sharpen the framing, and give you a
                clearer path forward.
              </p>
            </div>
            <ul className="space-y-4">
              {credentials.map((credential) => (
                <li key={credential} className="rounded-xl border border-slate-200 px-5 py-4 text-sm leading-7 text-slate-700">
                  <span className="mr-2 text-[#ff9800]">•</span>
                  {credential}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <h2 className="text-center text-3xl font-semibold text-[#0d47a1] md:text-4xl">Why people reach out</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-xl bg-[#f3f4f6] p-6 text-center">
              <h3 className="text-xl font-semibold text-[#1976d2]">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f9f9f9] py-16">
        <div className="container-shell">
          <h2 className="text-center text-3xl font-semibold text-[#0d47a1] md:text-4xl">Testimonials</h2>
          <div className="mt-8 space-y-6">
            {testimonials.map((item) => (
              <div key={item.author} className="mx-auto max-w-3xl rounded-xl bg-white px-6 py-8 text-center shadow-soft">
                <p className="text-base italic leading-8 text-slate-700">"{item.quote}"</p>
                <p className="mt-4 text-sm font-semibold text-[#1976d2]">- {item.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#e3f2fd] py-16">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold text-[#0d47a1] md:text-4xl">Get in touch</h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              If you need support with a PhD application, data science interview prep, CV optimisation, or research
              strategy, send a short email explaining what you need help with and where you are currently stuck.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl rounded-[1.5rem] bg-white p-8 shadow-soft">
            <h3 className="text-center text-2xl font-semibold text-[#1976d2]">Frequently asked questions</h3>
            <div className="mt-6 grid gap-4">
              {faqs.map((item) => (
                <div key={item.question} className="rounded-xl border border-slate-200 px-5 py-5 text-left">
                  <h4 className="text-lg font-semibold text-slate-900">{item.question}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`mailto:${contactEmail}?subject=Consulting enquiry`}
                  onClick={() => trackContactClick("email")}
                  className="inline-flex items-center justify-center rounded-md bg-[#1976d2] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1565c0]"
                >
                  {contactEmail}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackContactClick("whatsapp")}
                  className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5d]"
                >
                  {whatsappLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0d47a1] py-8 text-white">
        <div className="container-shell text-center text-sm leading-7">
          <p className="font-semibold">Evosolutions</p>
          <p>Consulting for PhD support, data science interview prep, research communication, and CV strategy.</p>
          <p>
            Contact:{" "}
            <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">
              {contactEmail}
            </a>
          </p>
          <p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick("whatsapp")}
              className="underline underline-offset-4"
            >
              {whatsappLabel}
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
