import React, { useMemo, useState } from "react";
import {
  Cloud,
  Server,
  ShieldCheck,
  Globe2,
  Database,
  Terminal,
  ArrowRight,
  Mail,
  CheckCircle2,
  Languages,
} from "lucide-react";

const content = {
  fr: {
    navContact: "Contact",
    badge: "Portfolio Cloud AWS",
    title: "AWS Cloud & Infrastructure Engineer",
    subtitle:
      "Déploiement d’applications web, infrastructure cloud, DevOps, hébergement sécurisé et optimisation AWS.",
    ctaProject: "Voir le projet",
    ctaContact: "Me contacter",
    profileName: "Franky KAMGAING",
    profileRole: "Cloud • Infrastructure • DevOps • Architecture SI",
    sectionProfile: "Profil",
    profileTitle:
      "Un profil IT orienté cloud, infrastructure et delivery applicatif",
    profileText:
      "Ingénieur IT orienté Cloud et Infrastructure, spécialisé dans la mise en place d’environnements AWS fiables, sécurisés et scalables. Mon expérience couvre le déploiement d’applications web, la configuration de serveurs Linux, la gestion DNS, le HTTPS, le reverse proxy Nginx et l’exploitation d’environnements applicatifs.",
    skills: [
      {
        icon: Cloud,
        title: "Cloud AWS",
        items: "EC2, S3, CloudFront, Route 53, IAM",
      },
      {
        icon: Server,
        title: "Infrastructure",
        items: "Linux, Nginx, PM2, SSL/HTTPS, DNS",
      },
      {
        icon: Terminal,
        title: "DevOps",
        items: "Déploiement, troubleshooting, monitoring, automatisation",
      },
      {
        icon: Database,
        title: "Web Apps",
        items: "React, Node.js, Express, MongoDB, API REST",
      },
    ],
    architectureLabel: "Architecture réalisée",
    architectureTitle: "Architecture AWS de production",
    user: "Utilisateur",
    frontend: "S3 Frontend React",
    api: "API",
    projectBadge: "Projet principal",
    projectTitle: "KFA Consulting Platform",
    projectText:
      "Mise en production d’une application web complète avec frontend React, backend Node.js, base de données MongoDB et architecture AWS sécurisée.",
    projectCards: [
      {
        icon: Globe2,
        title: "Frontend",
        text: "React hébergé sur S3 avec CloudFront",
      },
      {
        icon: Server,
        title: "Backend",
        text: "Node.js sur EC2 avec Nginx et PM2",
      },
      {
        icon: ShieldCheck,
        title: "DNS & Sécurité",
        text: "Route 53, HTTPS, SSL, reverse proxy",
      },
      {
        icon: CheckCircle2,
        title: "Résultat",
        text: "Plateforme scalable, professionnelle et disponible en production",
      },
    ],
    servicesLabel: "Services",
    servicesTitle: "Services proposés",
    services: [
      "Déploiement AWS",
      "Configuration EC2",
      "Hébergement S3",
      "CloudFront CDN",
      "Route 53 DNS",
      "Nginx Reverse Proxy",
      "SSL / HTTPS",
      "Déploiement React / Node.js",
      "Troubleshooting Cloud",
      "Optimisation coûts & performance",
      "Monitoring basique",
      "Documentation technique",
    ],
    contactTitle: "Contact",
    contactText:
      "Disponible pour des missions AWS, déploiement cloud, infrastructure web et support DevOps.",
  },
  en: {
    navContact: "Contact",
    badge: "AWS Cloud Portfolio",
    title: "AWS Cloud & Infrastructure Engineer",
    subtitle:
      "Web application deployment, cloud infrastructure, DevOps, secure hosting and AWS optimization.",
    ctaProject: "View project",
    ctaContact: "Contact me",
    profileName: "Franky KAMGAING",
    profileRole: "Cloud • Infrastructure • DevOps • IT Systems Architecture",
    sectionProfile: "Profile",
    profileTitle:
      "An IT profile focused on cloud, infrastructure and application delivery",
    profileText:
      "IT Engineer focused on Cloud and Infrastructure, specialized in building reliable, secure and scalable AWS environments. My experience covers web application deployment, Linux server configuration, DNS management, HTTPS, Nginx reverse proxy and application operations.",
    skills: [
      {
        icon: Cloud,
        title: "AWS Cloud",
        items: "EC2, S3, CloudFront, Route 53, IAM",
      },
      {
        icon: Server,
        title: "Infrastructure",
        items: "Linux, Nginx, PM2, SSL/HTTPS, DNS",
      },
      {
        icon: Terminal,
        title: "DevOps",
        items: "Deployment, troubleshooting, monitoring, automation",
      },
      {
        icon: Database,
        title: "Web Apps",
        items: "React, Node.js, Express, MongoDB, REST API",
      },
    ],
    architectureLabel: "Delivered architecture",
    architectureTitle: "Production AWS architecture",
    user: "User",
    frontend: "S3 React Frontend",
    api: "API",
    projectBadge: "Featured project",
    projectTitle: "KFA Consulting Platform",
    projectText:
      "Production deployment of a complete web application with React frontend, Node.js backend, MongoDB database and secure AWS architecture.",
    projectCards: [
      {
        icon: Globe2,
        title: "Frontend",
        text: "React hosted on S3 with CloudFront",
      },
      {
        icon: Server,
        title: "Backend",
        text: "Node.js on EC2 with Nginx and PM2",
      },
      {
        icon: ShieldCheck,
        title: "DNS & Security",
        text: "Route 53, HTTPS, SSL, reverse proxy",
      },
      {
        icon: CheckCircle2,
        title: "Outcome",
        text: "Scalable, professional and production-ready platform",
      },
    ],
    servicesLabel: "Services",
    servicesTitle: "Services offered",
    services: [
      "AWS deployment",
      "EC2 configuration",
      "S3 hosting",
      "CloudFront CDN",
      "Route 53 DNS",
      "Nginx Reverse Proxy",
      "SSL / HTTPS",
      "React / Node.js deployment",
      "Cloud troubleshooting",
      "Cost & performance optimization",
      "Basic monitoring",
      "Technical documentation",
    ],
    contactTitle: "Contact",
    contactText:
      "Available for AWS, cloud deployment, web infrastructure and DevOps support missions.",
  },
};

const stack = [
  "EC2",
  "S3",
  "CloudFront",
  "Route 53",
  "Nginx",
  "Node.js",
  "React",
  "MongoDB",
];
const contactEmail = "studigit10@gmail.com";

function Portfolio() {
  const [lang, setLang] = useState("fr");
  const t = useMemo(() => content[lang], [lang]);

  return (
    <main className="portfolio-page">
      <div className="language-switch" aria-label="Language switcher">
        <Languages size={18} />
        <button
          className={lang === "fr" ? "active" : ""}
          onClick={() => setLang("fr")}
        >
          FR
        </button>
        <button
          className={lang === "en" ? "active" : ""}
          onClick={() => setLang("en")}
        >
          EN
        </button>
      </div>

      <section className="hero">
        <div className="hero__content">
          <span className="badge">{t.badge}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
          <div className="hero__actions">
            <a href="#project" className="btn btn--primary">
              {t.ctaProject}
            </a>
            <a href="#contact" className="btn btn--ghost">
              {t.ctaContact}
            </a>
          </div>
        </div>

        <aside className="profile-card">
          <div className="profile-card__avatar">FK</div>
          <h2>{t.profileName}</h2>
          <p>{t.profileRole}</p>
          <div className="profile-card__stack">
            {stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </aside>
      </section>

      <section className="section intro">
        <span className="section-label">{t.sectionProfile}</span>
        <h2>{t.profileTitle}</h2>
        <p>{t.profileText}</p>
      </section>

      <section className="skills-grid">
        {t.skills.map(({ icon: Icon, title, items }) => (
          <article className="skill-card" key={title}>
            <Icon size={28} />
            <h3>{title}</h3>
            <p>{items}</p>
          </article>
        ))}
      </section>

      <section className="section architecture">
        <span className="section-label">{t.architectureLabel}</span>
        <h2>{t.architectureTitle}</h2>
        <div className="flow">
          <div>{t.user}</div>
          <ArrowRight />
          <div>Route 53</div>
          <ArrowRight />
          <div>CloudFront</div>
          <ArrowRight />
          <div>{t.frontend}</div>
        </div>
        <div className="flow flow--secondary">
          <div>{t.api}</div>
          <ArrowRight />
          <div>EC2 Ubuntu</div>
          <ArrowRight />
          <div>Nginx</div>
          <ArrowRight />
          <div>Node.js + PM2</div>
          <ArrowRight />
          <div>MongoDB</div>
        </div>
      </section>

      <section id="project" className="section project">
        <span className="badge">{t.projectBadge}</span>
        <h2>{t.projectTitle}</h2>
        <p>{t.projectText}</p>
        <div className="project__grid">
          {t.projectCards.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon />
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section services">
        <span className="section-label">{t.servicesLabel}</span>
        <h2>{t.servicesTitle}</h2>
        <div className="services__grid">
          {t.services.map((service) => (
            <span key={service}>{service}</span>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <Mail size={34} />
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a href={`mailto:${contactEmail}`} className="btn btn--primary">
          {contactEmail}
        </a>
      </section>
    </main>
  );
}

export default Portfolio;
