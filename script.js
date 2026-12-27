// Traductions FR / EN / DE pour démontrer la maîtrise trilingue
const translations = {
  fr: {
    nav_about: "Profil",
    nav_skills: "Compétences",
    nav_demo: "Démonstrateur",
    nav_business: "LMS-ECOM-MALI",
    nav_contact: "Me contacter",
    hero_badge: "Disponible pour un stage ou un emploi • Finance & Digital",
    hero_quote_prefix: "« Pour trouver un stage ou un emploi, il faut",
    hero_quote_highlight: "montrer ce que l’on sait faire",
    hero_quote_suffix: ", pas seulement le dire. »",
    hero_subtitle:
      "Je suis <strong>Ousmane KONE</strong>, titulaire d’une licence en <strong>Assurance, Banque & Finance</strong>, trilingue (Français, Anglais, Allemand), doté de solides compétences en informatique (Python, Création Web, Excel avancé) et promoteur de l’entreprise <strong>LMS-ECOM-MALI</strong>.",
    hero_btn_demo: "Voir ce que je sais faire",
    hero_btn_contact: "Discuter d’une opportunité",
    metric_degree: "Assurance, Banque & Finance",
    metric_langs: "Français • Anglais • Allemand",
    metric_biz: "LMS-ECOM-MALI",
    portrait_role: "Finance • Tech • E-Commerce",
    about_tag: "Profil & Formation",
    about_title: "Un profil hybride : rigueur financière, maîtrise technique et esprit d’entreprise",
    about_desc:
      "Allier la compréhension des mécanismes bancaires et financiers aux outils numériques modernes (Python, Web, Excel) pour créer de la valeur concrète dès le premier jour.",
    edu_title: "Licence en Assurance, Banque & Finance",
    edu_desc:
      "Formation académique complète couvrant l’analyse financière, la gestion des risques, les produits bancaires, les techniques d’assurance et la relation client.",
    edu_p1: "Analyse financière",
    edu_p2: "Gestion des risques",
    edu_p3: "Opérations bancaires",
    lang_title: "Communication Trilingue",
    lang_desc:
      "Capacité à évoluer dans des environnements internationaux, négocier avec des partenaires étrangers et rédiger des documents professionnels en trois langues.",
    lang_fr: "Français",
    lang_en: "Anglais",
    lang_de: "Allemand",
    level_native: "Courant / Professionnel",
    level_pro: "Professionnel / Business",
    level_inter: "Opérationnel / Technique",
    skills_tag: "Savoir-faire technique",
    skills_title: "Compétences solides en informatique & bureautique",
    skills_desc: "De l’analyse de données sous Excel et Python jusqu’à la création complète de sites web professionnels.",
    cat_dev: "Programmation",
    sk_python_title: "Automatisation & Données",
    sk_python_desc:
      "Écriture de scripts Python pour automatiser les tâches répétitives, traiter des fichiers de données et effectuer des calculs financiers fiables.",
    cat_web: "Création de sites",
    sk_web_title: "Conception & Développement Web",
    sk_web_desc:
      "Création de sites vitrines, portfolios et plateformes e-commerce modernes, responsives et orientés utilisateur (HTML, CSS, JavaScript).",
    cat_office: "Bureautique",
    sk_excel_title: "Tableaux de bord & Finance",
    sk_excel_desc:
      "Maîtrise des formules avancées, suivi de trésorerie, calcul de marges commerciales, tableaux croisés dynamiques et reporting.",
    cat_comm: "Communication",
    sk_office_title: "Rédaction & Présentations",
    sk_office_desc:
      "Structuration de rapports professionnels sous Word et conception de présentations percutantes sous PowerPoint pour convaincre clients et décideurs.",
    demo_tag: "Preuve par l'exemple",
    demo_title: "Démonstrateur interactif : Finance, Commerce & Code",
    demo_desc:
      "Plutôt que de simplement lister mes compétences, voici deux outils concrets intégrés directement dans ce portfolio.",
    sim_title: "📊 Simulateur de Rentabilité & Financement",
    sim_hint:
      "Simulez une opération commerciale (importation) ou un financement pour visualiser la marge nette et le prix conseillé en temps réel.",
    sim_amount: "Capital / Coût d’achat (FCFA)",
    sim_logistics: "Frais logistiques / Douane (%)",
    sim_margin: "Marge visée (%)",
    sim_res_cost: "Coût de revient total",
    sim_res_price: "Prix de vente conseillé",
    sim_res_profit: "Bénéfice net estimé",
    py_title: "🐍 Script Python — Suivi Import & Marges",
    py_copy: "Copier",
    py_hint:
      "Exemple d’automatisation utilisée pour calculer rapidement les coûts d’importation Chine → Mali et générer un résumé clair.",
    biz_tag: "Expérience Entrepreneuriale",
    biz_lead:
      "Promoteur d’une entreprise spécialisée dans la <strong>vente en ligne (e-commerce)</strong> et l’<strong>importation de marchandises de la Chine vers le Mali</strong>.",
    biz_desc:
      "Cette expérience de terrain m’a permis de maîtriser concrètement la chaîne de valeur commerciale : prospection de fournisseurs internationaux, négociation en anglais, gestion des coûts logistiques, suivi financier et satisfaction client au Mali.",
    biz_p1: "Sourcing & Import Chine → Mali",
    biz_p2: "Vente en ligne & Marketing digital",
    biz_p3: "Gestion financière & Relation client",
    flow_1_t: "Sourcing en Chine",
    flow_1_d: "Sélection de fournisseurs fiables et contrôle qualité.",
    flow_2_t: "Logistique & Importation",
    flow_2_d: "Optimisation des coûts de fret et suivi d’acheminement.",
    flow_3_t: "Distribution E-Commerce au Mali",
    flow_3_d: "Vente en ligne, livraison rapide et suivi client.",
    contact_tag: "Contact",
    contact_title: "Prêt à contribuer à vos projets",
    contact_desc:
      "Vous recherchez un stagiaire ou un collaborateur motivé en Assurance, Banque, Finance, Gestion de projet ou Digital ? Échangeons dès maintenant.",
    c_loc_label: "Localisation",
    c_biz_label: "Entreprise",
    c_lang_label: "Langues",
    btn_print: "🖨️ Imprimer / Sauvegarder en PDF",
    form_title: "Envoyer un message",
    form_name: "Votre nom / Entreprise",
    form_email: "Votre email",
    form_subject: "Objet",
    opt_intern: "Proposition de stage",
    opt_job: "Opportunité d'emploi",
    opt_project: "Projet Web / Python / E-commerce",
    form_msg: "Message",
    form_send: "Envoyer le message",
    footer_rights: "Portfolio professionnel & LMS-ECOM-MALI.",
    footer_top: "Haut de page ↑",
  },
  en: {
    nav_about: "Profile",
    nav_skills: "Skills",
    nav_demo: "Live Demo",
    nav_business: "LMS-ECOM-MALI",
    nav_contact: "Contact Me",
    hero_badge: "Available for Internship or Full-Time Role • Finance & Tech",
    hero_quote_prefix: "“To land an internship or a job, you must",
    hero_quote_highlight: "show what you can do",
    hero_quote_suffix: ", not just talk about it.”",
    hero_subtitle:
      "I am <strong>Ousmane KONE</strong>, holding a Bachelor’s degree in <strong>Insurance, Banking & Finance</strong>, trilingual (French, English, German), skilled in IT (Python, Web Development, Advanced Excel) and founder of <strong>LMS-ECOM-MALI</strong>.",
    hero_btn_demo: "See What I Can Do",
    hero_btn_contact: "Discuss an Opportunity",
    metric_degree: "Insurance, Banking & Finance",
    metric_langs: "French • English • German",
    metric_biz: "LMS-ECOM-MALI",
    portrait_role: "Finance • Tech • E-Commerce",
    about_tag: "Profile & Education",
    about_title: "A hybrid profile: financial rigor, technical skills, and entrepreneurial drive",
    about_desc:
      "Combining banking and financial expertise with modern digital tools (Python, Web, Excel) to deliver measurable value from day one.",
    edu_title: "Bachelor in Insurance, Banking & Finance",
    edu_desc:
      "Comprehensive academic training covering financial analysis, risk management, banking operations, insurance products, and client advisory.",
    edu_p1: "Financial Analysis",
    edu_p2: "Risk Management",
    edu_p3: "Banking Operations",
    lang_title: "Trilingual Communication",
    lang_desc:
      "Able to operate in international environments, negotiate with foreign suppliers, and draft professional reports in three languages.",
    lang_fr: "French",
    lang_en: "English",
    lang_de: "German",
    level_native: "Fluent / Professional",
    level_pro: "Professional / Business",
    level_inter: "Working / Technical",
    skills_tag: "Technical Expertise",
    skills_title: "Strong IT & Office Productivity Skills",
    skills_desc: "From data analysis in Excel and Python to building complete, responsive websites.",
    cat_dev: "Programming",
    sk_python_title: "Automation & Data",
    sk_python_desc:
      "Writing Python scripts to automate repetitive tasks, process data files, and perform reliable financial calculations.",
    cat_web: "Web Creation",
    sk_web_title: "Web Design & Development",
    sk_web_desc:
      "Building modern, responsive showcase websites, portfolios, and e-commerce platforms using HTML, CSS, and JavaScript.",
    cat_office: "Office Suite",
    sk_excel_title: "Dashboards & Finance",
    sk_excel_desc:
      "Advanced formulas, cash-flow tracking, commercial margin modeling, pivot tables, and management reporting.",
    cat_comm: "Communication",
    sk_office_title: "Reports & Presentations",
    sk_office_desc:
      "Structuring clear executive reports in Word and crafting impactful PowerPoint decks for stakeholders.",
    demo_tag: "Proof by Example",
    demo_title: "Interactive Showcase: Finance, Trade & Code",
    demo_desc:
      "Instead of merely listing my skills, here are two concrete tools built directly into this portfolio.",
    sim_title: "📊 Profitability & Import Simulator",
    sim_hint:
      "Simulate a commercial import operation or financing scenario to calculate total cost and net profit in real time.",
    sim_amount: "Capital / Purchase Cost (FCFA)",
    sim_logistics: "Logistics / Customs (%)",
    sim_margin: "Target Margin (%)",
    sim_res_cost: "Total Landed Cost",
    sim_res_price: "Suggested Selling Price",
    sim_res_profit: "Estimated Net Profit",
    py_title: "🐍 Python Script — Import & Margin Tracker",
    py_copy: "Copy",
    py_hint:
      "Example automation used to quickly compute China → Mali import costs and generate a clear summary.",
    biz_tag: "Entrepreneurial Experience",
    biz_lead:
      "Founder of a company specialized in <strong>online retail (e-commerce)</strong> and <strong>importing goods from China to Mali</strong>.",
    biz_desc:
      "This hands-on venture taught me the end-to-end commercial value chain: international supplier sourcing, English negotiation, logistics cost control, financial tracking, and customer satisfaction in Mali.",
    biz_p1: "Sourcing & Import China → Mali",
    biz_p2: "Online Sales & Digital Marketing",
    biz_p3: "Financial Control & Client Care",
    flow_1_t: "Sourcing in China",
    flow_1_d: "Reliable supplier selection and quality verification.",
    flow_2_t: "Logistics & Import",
    flow_2_d: "Freight cost optimization and shipment tracking.",
    flow_3_t: "E-Commerce Delivery in Mali",
    flow_3_d: "Online sales, fast delivery, and customer follow-up.",
    contact_tag: "Contact",
    contact_title: "Ready to contribute to your team",
    contact_desc:
      "Looking for a motivated intern or junior specialist in Insurance, Banking, Finance, Project Management, or Digital? Let’s connect.",
    c_loc_label: "Location",
    c_biz_label: "Company",
    c_lang_label: "Languages",
    btn_print: "🖨️ Print / Save as PDF",
    form_title: "Send a Message",
    form_name: "Your Name / Company",
    form_email: "Your Email",
    form_subject: "Subject",
    opt_intern: "Internship Opportunity",
    opt_job: "Job Opportunity",
    opt_project: "Web / Python / E-commerce Project",
    form_msg: "Message",
    form_send: "Send Message",
    footer_rights: "Professional Portfolio & LMS-ECOM-MALI.",
    footer_top: "Back to top ↑",
  },
  de: {
    nav_about: "Profil",
    nav_skills: "Kompetenzen",
    nav_demo: "Live-Demo",
    nav_business: "LMS-ECOM-MALI",
    nav_contact: "Kontakt",
    hero_badge: "Verfügbar für Praktikum oder Festanstellung • Finanzen & Digital",
    hero_quote_prefix: "„Um ein Praktikum oder einen Job zu finden, muss man",
    hero_quote_highlight: "zeigen, was man kann",
    hero_quote_suffix: ", nicht nur darüber sprechen.“",
    hero_subtitle:
      "Ich bin <strong>Ousmane KONE</strong>, Absolvent (Licence) in <strong>Versicherung, Bank- und Finanzwesen</strong>, dreisprachig (Französisch, Englisch, Deutsch), mit fundierten IT-Kenntnissen (Python, Webentwicklung, Excel) und Gründer von <strong>LMS-ECOM-MALI</strong>.",
    hero_btn_demo: "Meine Fähigkeiten testen",
    hero_btn_contact: "Kontakt aufnehmen",
    metric_degree: "Versicherung, Bank & Finanzen",
    metric_langs: "Französisch • Englisch • Deutsch",
    metric_biz: "LMS-ECOM-MALI",
    portrait_role: "Finanzen • Tech • E-Commerce",
    about_tag: "Profil & Ausbildung",
    about_title: "Ein hybrides Profil: Finanzkompetenz, IT-Praxis und Unternehmergeist",
    about_desc:
      "Verbindung von fundiertem Bank- und Finanzwissen mit modernen digitalen Werkzeugen (Python, Web, Excel) für messbaren Mehrwert ab dem ersten Tag.",
    edu_title: "Licence in Versicherung, Bank- & Finanzwesen",
    edu_desc:
      "Umfassendes Studium in Finanzanalyse, Risikomanagement, Bankgeschäften, Versicherungstechnik und Kundenberatung.",
    edu_p1: "Finanzanalyse",
    edu_p2: "Risikomanagement",
    edu_p3: "Bankgeschäfte",
    lang_title: "Dreisprachige Kommunikation",
    lang_desc:
      "Sicher in internationalen Teams, Verhandlungen mit ausländischen Partnern und Erstellung professioneller Dokumente in drei Sprachen.",
    lang_fr: "Französisch",
    lang_en: "Englisch",
    lang_de: "Deutsch",
    level_native: "Fließend / Verhandlungssicher",
    level_pro: "Fließend / Business",
    level_inter: "Gute Kenntnisse / Technisch",
    skills_tag: "Technische Fähigkeiten",
    skills_title: "Solide IT- & Office-Kompetenzen",
    skills_desc: "Von Datenanalyse mit Excel und Python bis hin zur Erstellung professioneller Websites.",
    cat_dev: "Programmierung",
    sk_python_title: "Automatisierung & Daten",
    sk_python_desc:
      "Entwicklung von Python-Skripten zur Automatisierung wiederkehrender Aufgaben und für präzise Finanzberechnungen.",
    cat_web: "Webentwicklung",
    sk_web_title: "Webdesign & Entwicklung",
    sk_web_desc:
      "Erstellung moderner, responsiver Websites, Portfolios und E-Commerce-Plattformen mit HTML, CSS und JavaScript.",
    cat_office: "Office-Suite",
    sk_excel_title: "Dashboards & Finanzen",
    sk_excel_desc:
      "Komplexe Formeln, Liquiditätsplanung, Margenberechnung, Pivot-Tabellen und professionelles Reporting.",
    cat_comm: "Kommunikation",
    sk_office_title: "Berichte & Präsentationen",
    sk_office_desc:
      "Strukturierte Berichte in Word und überzeugende PowerPoint-Präsentationen für Kunden und Entscheider.",
    demo_tag: "Beweis durch Praxis",
    demo_title: "Interaktive Demo: Finanzen, Handel & Code",
    demo_desc:
      "Statt Fähigkeiten nur aufzulisten, zeige ich hier zwei direkt integrierte Werkzeuge.",
    sim_title: "📊 Rentabilitäts- & Importrechner",
    sim_hint:
      "Simulieren Sie ein Handelsgeschäft und sehen Sie Gesamtkosten, Verkaufspreis und Nettogewinn in Echtzeit.",
    sim_amount: "Kapital / Einkaufskosten (FCFA)",
    sim_logistics: "Logistik / Zoll (%)",
    sim_margin: "Zielmarge (%)",
    sim_res_cost: "Gesamtkosten",
    sim_res_price: "Empfohlener Verkaufspreis",
    sim_res_profit: "Geschätzter Nettogewinn",
    py_title: "🐍 Python-Skript — Import- & Margenrechner",
    py_copy: "Kopieren",
    py_hint:
      "Automatisierungsbeispiel zur schnellen Berechnung von Importkosten China → Mali.",
    biz_tag: "Unternehmerische Erfahrung",
    biz_lead:
      "Gründer eines Unternehmens für <strong>Online-Handel (E-Commerce)</strong> und <strong>Warenimport von China nach Mali</strong>.",
    biz_desc:
      "Durch diese Praxiserfahrung beherrsche ich die gesamte Wertschöpfungskette: Lieferantensuche, Verhandlungen auf Englisch, Logistikkontrolle, Finanzmanagement und Kundenservice in Mali.",
    biz_p1: "Sourcing & Import China → Mali",
    biz_p2: "Online-Handel & Digitales Marketing",
    biz_p3: "Finanzkontrolle & Kundenservice",
    flow_1_t: "Sourcing in China",
    flow_1_d: "Auswahl zuverlässiger Lieferanten und Qualitätskontrolle.",
    flow_2_t: "Logistik & Import",
    flow_2_d: "Optimierung der Frachtkosten und Sendungsverfolgung.",
    flow_3_t: "E-Commerce-Vertrieb in Mali",
    flow_3_d: "Online-Verkauf, schnelle Lieferung und Kundenbetreuung.",
    contact_tag: "Kontakt",
    contact_title: "Bereit für Ihre Projekte",
    contact_desc:
      "Sie suchen einen motivierten Praktikanten oder Mitarbeiter im Bereich Finanzen, Bank, Versicherung oder Digital? Schreiben Sie mir.",
    c_loc_label: "Standort",
    c_biz_label: "Unternehmen",
    c_lang_label: "Sprachen",
    btn_print: "🖨️ Drucken / Als PDF speichern",
    form_title: "Nachricht senden",
    form_name: "Ihr Name / Unternehmen",
    form_email: "Ihre E-Mail",
    form_subject: "Betreff",
    opt_intern: "Praktikumsangebot",
    opt_job: "Stellenangebot",
    opt_project: "Web- / Python- / E-Commerce-Projekt",
    form_msg: "Nachricht",
    form_send: "Nachricht senden",
    footer_rights: "Professionelles Portfolio & LMS-ECOM-MALI.",
    footer_top: "Nach oben ↑",
  },
};

// Appliquer la langue sélectionnée
function setLanguage(lang) {
  const dict = translations[lang] || translations.fr;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Simulateur de rentabilité (Finance + Import)
const simAmount = document.getElementById("simAmount");
const simLogistics = document.getElementById("simLogistics");
const simMargin = document.getElementById("simMargin");
const resTotalCost = document.getElementById("resTotalCost");
const resSellPrice = document.getElementById("resSellPrice");
const resNetProfit = document.getElementById("resNetProfit");

function formatFCFA(num) {
  return `${Math.round(num).toLocaleString("fr-FR")} FCFA`;
}

function updateSimulation() {
  const amount = Math.max(0, parseFloat(simAmount.value) || 0);
  const logisticsRate = Math.max(0, parseFloat(simLogistics.value) || 0) / 100;
  const marginRate = Math.max(0, parseFloat(simMargin.value) || 0) / 100;

  const totalCost = amount * (1 + logisticsRate);
  const netProfit = totalCost * marginRate;
  const sellPrice = totalCost + netProfit;

  resTotalCost.textContent = formatFCFA(totalCost);
  resSellPrice.textContent = formatFCFA(sellPrice);
  resNetProfit.textContent = `+${formatFCFA(netProfit)}`;
}

[simAmount, simLogistics, simMargin].forEach((input) => {
  input.addEventListener("input", updateSimulation);
});
updateSimulation();

// Copier le script Python
const copyCodeBtn = document.getElementById("copyCodeBtn");
const pythonSnippet = document.getElementById("pythonSnippet");

copyCodeBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pythonSnippet.textContent);
    const original = copyCodeBtn.textContent;
    copyCodeBtn.textContent = "✓";
    setTimeout(() => {
      copyCodeBtn.textContent = original;
    }, 1600);
  } catch {
    copyCodeBtn.textContent = "OK";
  }
});

// Formulaire de contact (démonstration interactive)
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const lang = document.documentElement.lang || "fr";
  const messages = {
    fr: `Merci ${name} ! Votre message a bien été préparé (mode démonstration).`,
    en: `Thank you ${name}! Your message has been prepared (demo mode).`,
    de: `Danke ${name}! Ihre Nachricht wurde vorbereitet (Demo-Modus).`,
  };
  formFeedback.textContent = messages[lang] || messages.fr;
  contactForm.reset();
});

// Année dynamique
document.getElementById("year").textContent = new Date().getFullYear();
