"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3,
  Footprints, HeartPulse, Menu, MapPin, Phone, ShieldCheck, Sparkles, X
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Soins de pédicurie",
    description: "Un soin attentif et adapté pour retrouver confort et bien-être au quotidien.",
    tags: ["Ongles", "Cors & callosités", "Confort du pied"],
    icon: <Footprints />
  },
  {
    number: "02",
    title: "Bilan podologique",
    description: "Une évaluation personnalisée de votre posture et de votre façon de marcher.",
    tags: ["Analyse", "Prévention", "Conseils"],
    icon: <HeartPulse />
  },
  {
    number: "03",
    title: "Semelles orthopédiques",
    description: "Un accompagnement sur mesure pour améliorer vos appuis et votre confort.",
    tags: ["Étude des appuis", "Conception", "Suivi"],
    icon: <ShieldCheck />
  }
];

const faqs = [
  ["Quand consulter un pédicure-podologue ?", "En cas de douleur au pied, de gêne à la marche, d'inconfort au niveau des ongles ou simplement pour faire le point sur votre santé podologique."],
  ["Comment se déroule une première consultation ?", "Le rendez-vous commence par un échange sur vos besoins et vos habitudes. Un examen adapté est ensuite réalisé afin de vous proposer des conseils ou une prise en charge personnalisée."],
  ["Que faut-il apporter au rendez-vous ?", "Si vous en avez, pensez à apporter vos anciennes semelles, vos chaussures habituelles et tout document médical utile à votre prise en charge."]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="topline">
        <span>PRENDRE SOIN DE VOS PIEDS, C’EST PRENDRE SOIN DE VOUS.</span>
        <a href="#contact">Prendre rendez-vous <ArrowUpRight size={13} /></a>
      </div>

      <header className="header">
        <a className="brand" href="#" aria-label="Accueil">
          <span className="brand-mark"><Footprints size={22} strokeWidth={1.4} /></span>
          <span className="brand-copy"><strong>AURÉLIEN FREYDIGER</strong><small>PODOLOGUE · PÉDICURE</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#expertise" onClick={closeMenu}>Expertises</a>
          <a href="#approche" onClick={closeMenu}>Le cabinet</a>
          <a href="#faq" onClick={closeMenu}>Questions fréquentes</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Prendre rendez-vous <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> PODOLOGIE & PÉDICURIE</div>
          <h1>Chaque pas<br />compte<span className="serif-italic">.</span></h1>
          <p className="hero-lead">Prenez soin de vos pieds avec une approche attentive, professionnelle et adaptée à vos besoins.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">Prendre rendez-vous <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#expertise">Découvrir les soins <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note">
            <span className="note-icon"><Sparkles size={16} /></span>
            <span>Une prise en charge personnalisée<br /><strong>à chaque étape.</strong></span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" role="img" aria-label="Intérieur lumineux et apaisant d'un cabinet de soin">
            <div className="image-overlay">
              <span>LE SOIN AU CŒUR DE VOTRE QUOTIDIEN</span>
              <span className="image-index">01 — 03</span>
            </div>
          </div>
          <div className="hero-stamp"><span>LE BON<br />ÉQUILIBRE</span><Footprints size={24} strokeWidth={1.3} /></div>
          <div className="vertical-caption">AURÉLIEN FREYDIGER · PODOLOGUE</div>
        </div>
        <div className="hero-bottom"><span>01 / 03</span><span className="bottom-line" /><span>BIEN-ÊTRE · MOBILITÉ · PRÉVENTION</span></div>
      </section>

      <section className="intro-band">
        <p>VOTRE CONFORT<br />EST ESSENTIEL.</p>
        <div className="intro-rule" />
        <h2>Des soins ciblés, une écoute attentive et des conseils concrets pour avancer <em>sereinement.</em></h2>
      </section>

      <section className="section services" id="expertise">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> LES EXPERTISES</div><h2>Prendre soin,<br /><em>à chaque pas.</em></h2></div>
          <p>Parce que chaque pied est unique, les soins et conseils sont pensés en fonction de votre situation et de vos besoins.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top"><span>{service.number} / 03</span><span className="service-icon">{service.icon}</span></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a href="#contact" className="card-link" aria-label={`En savoir plus : ${service.title}`}><ArrowUpRight size={19} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approche">
        <div className="approach-photo">
          <div className="photo-caption"><span>UNE APPROCHE HUMAINE</span><span>02 — 03</span></div>
        </div>
        <div className="approach-copy">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> LE CABINET</div>
          <h2>L’attention<br />du détail.<br /><em>Le sens du soin.</em></h2>
          <p>Écouter, comprendre et accompagner. Chaque consultation est l’occasion de faire le point sur votre confort et de trouver des réponses adaptées à votre quotidien.</p>
          <div className="approach-points">
            <div><span className="check"><Check size={14} /></span><span><strong>Écoute & échange</strong><small>Comprendre vos attentes et votre quotidien.</small></span></div>
            <div><span className="check"><Check size={14} /></span><span><strong>Prise en charge adaptée</strong><small>Des soins et conseils selon vos besoins.</small></span></div>
            <div><span className="check"><Check size={14} /></span><span><strong>Suivi & prévention</strong><small>Vous accompagner dans la durée.</small></span></div>
          </div>
          <a className="button button-light" href="#contact">Échanger avec le cabinet <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-mark">“</span>
        <blockquote>Le bien-être commence<br />souvent <em>par un pas.</em></blockquote>
        <span className="quote-caption">AURÉLIEN FREYDIGER · PODOLOGUE-PÉDICURE</span>
      </section>

      <section className="section faq-section" id="faq">
        <div className="faq-intro">
          <div className="eyebrow"><span className="eyebrow-line" /> VOS QUESTIONS</div>
          <h2>Besoin d’en<br /><em>savoir plus ?</em></h2>
          <p>Quelques réponses pour préparer votre venue en toute tranquillité.</p>
          <a className="text-link" href="#contact">Une autre question ? Contactez-nous <ArrowUpRight size={15} /></a>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], i) => (
            <div className={`faq-item ${activeFaq === i ? "faq-active" : ""}`} key={question}>
              <button onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                <span className="faq-number">0{i + 1}</span><strong>{question}</strong><ChevronDown size={18} />
              </button>
              {activeFaq === i && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-top">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PRENONS CONTACT</div>
          <h2>Prêt à faire<br /><em>le premier pas ?</em></h2>
          <p>Pour toute demande d’information ou pour organiser votre rendez-vous, contactez le cabinet.</p>
          <a className="button button-light" href="mailto:contact@votre-cabinet.fr?subject=Demande%20de%20rendez-vous">Contacter le cabinet <ArrowUpRight size={17} /></a>
        </div>
        <div className="contact-details">
          <div className="detail"><span className="detail-icon"><Phone size={17} /></span><div><small>TÉLÉPHONE</small><a href="tel:+33000000000">À compléter</a></div></div>
          <div className="detail"><span className="detail-icon"><MapPin size={17} /></span><div><small>ADRESSE DU CABINET</small><span>Adresse à compléter</span></div></div>
          <div className="detail"><span className="detail-icon"><Clock3 size={17} /></span><div><small>HORAIRES</small><span>Sur rendez-vous</span></div></div>
        </div>
        <div className="contact-bottom"><span>UNE QUESTION ? ÉCRIVEZ-NOUS.</span><span>03 — 03</span></div>
      </section>

      <footer className="footer">
        <a className="brand brand-footer" href="#">
          <span className="brand-mark"><Footprints size={21} strokeWidth={1.4} /></span>
          <span className="brand-copy"><strong>AURÉLIEN FREYDIGER</strong><small>PODOLOGUE · PÉDICURE</small></span>
        </a>
        <span className="footer-copy">© {new Date().getFullYear()} Aurélien Freydiger. Tous droits réservés.</span>
        <div className="footer-links"><a href="#contact">Contact</a><a href="/mentions-legales">Mentions légales</a></div>
      </footer>
    </main>
  );
}
