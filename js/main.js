/* ================================================================
   GECP SOLUTIONS · JAVASCRIPT
   1. Configuración (enlaces de Calendly y WhatsApp)
   2. Traducciones al inglés
   3. Cambio de idioma
   4. Menú móvil
   ================================================================ */

/* ----------------------------------------------------------------
   1. CONFIGURACIÓN
   PENDIENTE: completa estos dos valores cuando los tengas.
   Mientras estén vacíos, los botones llevan a la sección de contacto.
   ---------------------------------------------------------------- */
const CONFIG = {
    calendly: "",    // ej: "https://calendly.com/tu-usuario/20min"
    whatsapp: "",    // país + número, sin + ni espacios. ej: "573001234567"
    waTexto: {
        es: "Hola, quiero agendar una reunión para hablar de los indicadores de mi empresa.",
        en: "Hi, I'd like to schedule a meeting to talk about my company's reports and KPIs."
    }
};

/* ----------------------------------------------------------------
   2. TRADUCCIONES AL INGLÉS
   El español se toma directamente del HTML. Aquí solo va el inglés,
   con la misma clave que el atributo data-i18n del HTML.
   ---------------------------------------------------------------- */
const EN = {
    "meta.title": "Gecp Solutions | Clear KPIs for your business",
    "meta.desc": "We turn your company's Excel reports into clear KPIs that update themselves. Know where you make and lose money.",

    "nav.problems": "Problems",
    "nav.demo": "Example",
    "nav.services": "Services",
    "nav.clients": "Clients",
    "nav.process": "How we work",
    "nav.faq": "FAQ",
    "nav.cta": "Book a meeting",
    "nav.menu": "Open menu",

    "common.illustrative": "Illustrative data",
    "common.budget": "Budget",
    "m.1": "Jan", "m.2": "Feb", "m.3": "Mar", "m.4": "Apr",
    "m.5": "May", "m.6": "Jun", "m.7": "Jul", "m.8": "Aug",

    "hero.eyebrow": "Business intelligence for small businesses",
    "hero.title": "Find out where your business makes and loses money.",
    "hero.sub": "We turn your Excel reports into clear KPIs that update themselves. Fewer hours building reports, more time deciding how to sell more and spend better.",
    "hero.tag1": "We start from your Excel files",
    "hero.tag2": "No need to change your systems",
    "hero.tag3": "Measurable results",
    "hero.cta1": "Book a free 20-min meeting",
    "hero.cta2": "See an example",
    "hero.mockAria": "Illustrative example of a sales report",
    "hero.mockTitle": "Sales summary · August",
    "hero.k1": "Sales this month",
    "hero.k2": "Annual target",
    "hero.k3": "vs last year",
    "hero.chartAria": "Monthly sales vs budget",
    "hero.lg1": "Below budget",
    "hero.lg2": "Above budget",
    "hero.lg3": "Forecast",

    "pr.title": "Sound familiar?",
    "pr.lead": "What we hear most often from managers who run their business on Excel spreadsheets.",
    "pr.c1t": "Your information is scattered everywhere",
    "pr.c1p": "Sales in one spreadsheet, expenses in another, inventory in the system. Nobody sees the full picture.",
    "pr.c2t": "Closing the month takes days",
    "pr.c2p": "Your team spends hours copying, pasting and checking numbers instead of finding ways to sell more.",
    "pr.c3t": "Problems show up after they've cost you money",
    "pr.c3p": "A product line that isn't selling or an expense that spikes is discovered weeks later, when it's too late.",
    "pr.c4t": "You don't know what really makes you money",
    "pr.c4p": "Which product, customer or branch is profitable? Without KPIs, decisions are made on gut feeling.",

    "ba.title": "From manual reports to data-driven decisions",
    "ba.lead": "You don't have to change how you work. We take what you already have and turn it into useful information.",
    "ba.beforeT": "Today, with Excel",
    "ba.b1": "Reports built by hand every week or month",
    "ba.b2": "Different numbers depending on who made the file",
    "ba.b3": "Typing errors nobody catches",
    "ba.b4": "Decisions based on gut feeling",
    "ba.afterT": "With Gecp Solutions",
    "ba.a1": "Reports that update themselves",
    "ba.a2": "One version of the numbers for everyone",
    "ba.a3": "Alerts when something goes off target",
    "ba.a4": "Data-driven decisions, with their impact measured",

    "ind.title": "What can you track in your business?",
    "ind.lead": "Each area answers a specific business question. It works for any industry.",
    "ind.c1t": "Sales and growth",
    "ind.c1a": "Sales vs budget",
    "ind.c1b": "Sales by product and branch",
    "ind.c1c": "New and returning customers",
    "ind.c1q": "Am I selling what I planned, and where?",
    "ind.c2t": "Finance and profitability",
    "ind.c2a": "Revenue, expenses and profit",
    "ind.c2b": "Margins by product",
    "ind.c2c": "Receivables and cash flow",
    "ind.c2q": "Is my business really making money?",
    "ind.c3t": "Operations and inventory",
    "ind.c3a": "Inventory turnover",
    "ind.c3b": "Operating costs",
    "ind.c3c": "Team productivity",
    "ind.c3q": "Am I running efficiently or wasting resources?",
    "ind.c4t": "Customers",
    "ind.c4a": "Active and lost customers",
    "ind.c4b": "Average ticket",
    "ind.c4c": "Profitability per customer",
    "ind.c4q": "Which customers are worth it, and which am I losing?",

    "db.title": "This is how you'd see your results, every day",
    "db.lead": "One dashboard with KPIs, charts and alerts. Open it from your computer or your phone.",
    "db.name": "Management dashboard · August",
    "db.cap": "Illustrative figures, not from real clients.",
    "db.k1": "Sales this month",
    "db.k1d": "▲ 12% vs August last year",
    "db.k2": "Annual sales target",
    "db.k2d": "▼ 6 pts below plan",
    "db.k3": "Gross margin",
    "db.k3d": "▲ 3 pts",
    "db.k4": "Active customers",
    "db.k4d": "▼ 5% this quarter",
    "db.barsT": "Target achievement by line",
    "db.lineA": "Line A",
    "db.lineB": "Line B",
    "db.lineC": "Line C",
    "db.barsN": "Yellow: below target.",
    "db.donutT": "Cost breakdown",
    "db.donutAria": "Cost breakdown by category",
    "db.d1": "Payroll",
    "db.d2": "Raw materials",
    "db.d3": "Logistics",
    "db.d4": "Rent",
    "db.d5": "Other",
    "db.alertsT": "Automatic alerts",
    "db.al1": "Line A exceeded its monthly budget.",
    "db.al2": "Line C is 24 pts below target.",
    "db.al3": "Active customers fell 5% while costs rose 9%.",
    "db.lineT": "Sales vs budget and forecast",
    "db.lineAria": "Actual sales, budget and forecast by month",
    "db.lg1": "Actual sales",
    "db.lg3": "Forecast",
    "db.anT": "What's happening and what to do",
    "db.an1t": "✅ The good news:",
    "db.an1": "sales have beaten the budget since April and the margin improved by 3 points.",
    "db.an2t": "⚠️ What to review:",
    "db.an2": "year-to-date is still at 94% because of the first quarter, and Line C is not reaching its target. Review pricing, inventory and the sales team for that line.",
    "db.an3t": "💡 Opportunity:",
    "db.an3": "there are fewer active customers while costs are rising. It's worth reaching out to those who stopped buying and renegotiating the largest cost items.",
    "db.cta": "I want a dashboard like this",

    "sv.title": "Solutions for every stage",
    "sv.lead": "First you see your results, then you save time, and then you get ahead of what's coming.",
    "sv.s1": "Stage 1",
    "sv.c1t": "📊 Track your results",
    "sv.c1p": "See how your business is doing in one place, with a single version of the numbers.",
    "sv.c1a": "Clear KPIs by area",
    "sv.c1b": "All your data sources in one place",
    "sv.c1c": "Tracking of targets and budget",
    "sv.s2": "Stage 2",
    "sv.c2t": "⚙️ Automate your reports",
    "sv.c2p": "Free your team from repetitive tasks so they can focus on selling and deciding.",
    "sv.c2a": "Reports that generate themselves",
    "sv.c2b": "No typing errors",
    "sv.c2c": "Your systems and files connected",
    "sv.s3": "Stage 3",
    "sv.c3t": "🔮 Anticipate opportunities and risks",
    "sv.c3p": "Act before the problem happens, not after.",
    "sv.c3a": "Sales forecasting",
    "sv.c3b": "Customers at risk of leaving",
    "sv.c3c": "Alerts for unusual changes",
    "sv.note": "Most companies start with stage 1. If your data is already organized, we can go straight to automation or forecasting.",

    "cl.title": "Companies already deciding with their data",
    "cl.lead": "Some of the projects we have delivered.",
    "cl.challenge": "Challenge:",
    "cl.solution": "Solution:",
    "cl.c1s": "[Industry]", "cl.c1t": "[Client name]", "cl.c1r": "[The problem the company had]", "cl.c1q": "[What we built]", "cl.c1res": "[Measurable result: time saved, sales, costs…]",
    "cl.c2s": "[Industry]", "cl.c2t": "[Client name]", "cl.c2r": "[The problem the company had]", "cl.c2q": "[What we built]", "cl.c2res": "[Measurable result: time saved, sales, costs…]",
    "cl.c3s": "[Industry]", "cl.c3t": "[Client name]", "cl.c3r": "[The problem the company had]", "cl.c3q": "[What we built]", "cl.c3res": "[Measurable result: time saved, sales, costs…]",

    "ps.title": "How we work",
    "ps.lead": "Four clear steps, from the first conversation to measuring results.",
    "ps.s1t": "First conversation",
    "ps.s1p": "20 minutes, free. Tell us how you handle your reports today and what you'd like to know.",
    "ps.s2t": "Assessment and proposal",
    "ps.s2p": "We review your files and send you a clear proposal with scope, timeline and cost.",
    "ps.s3t": "Build",
    "ps.s3p": "We connect your data and build the KPIs, validating them with you.",
    "ps.s4t": "Follow-up and impact",
    "ps.s4p": "We support you as you use them and measure whether the KPIs helped improve your results.",

    "fq.title": "Frequently asked questions",
    "fq.lead": "Short answers to what we're asked most.",
    "fq.q1": "Is my company too small for this?",
    "fq.a1": "No. We work mostly with small businesses that keep their reports in Excel today. In a small company every hour and every dollar counts even more.",
    "fq.q2": "Do I need to know Power BI or anything technical?",
    "fq.a2": "No. We build everything and your team just views the KPIs, like opening a web page. If the solution needs a license, we explain which one and what it costs before you decide.",
    "fq.q3": "Can you automate the reports we build in Excel today?",
    "fq.a3": "Yes. We take your current reports and make them update themselves, with the KPIs you already use and the ones you're missing.",
    "fq.q4": "How much does it cost?",
    "fq.a4": "It depends on how many data sources you have and how many KPIs you need. After the first conversation we send you a clear proposal, with no commitment.",
    "fq.q5": "How long does it take?",
    "fq.a5": "It depends on the state of your data and the scope. We set the timeline with you during the assessment.",
    "fq.q6": "Is my information safe?",
    "fq.a6": "Yes. We only access the information the project needs, we treat it confidentially and we can sign a non-disclosure agreement.",
    "fq.q7": "What happens after the project is delivered?",
    "fq.a7": "We stay with you: we answer questions, adjust KPIs and measure with your team whether they are helping improve results.",

    "ct.title": "Ready to know how your business is really doing?",
    "ct.lead": "Book a 20-minute conversation, free and with no commitment. We'll tell you which KPIs you could have and how much time you could save.",
    "ct.cal": "📅 Book a 20-min meeting",
    "ct.wa": "💬 Message us on WhatsApp",
    "ct.waAria": "Message us on WhatsApp",

    "ft.tag": "Clear KPIs for small businesses that want to grow."
};

/* ----------------------------------------------------------------
   3. CAMBIO DE IDIOMA
   ---------------------------------------------------------------- */
const ES = {};
const textos = document.querySelectorAll("[data-i18n]");
const arias = document.querySelectorAll("[data-i18n-aria]");

// Guarda el español original del HTML
textos.forEach(el => { ES[el.dataset.i18n] = el.innerHTML; });
arias.forEach(el => { ES["aria:" + el.dataset.i18nAria] = el.getAttribute("aria-label"); });
ES["meta.title"] = document.title;
ES["meta.desc"] = document.querySelector('meta[name="description"]').content;

function aplicarIdioma(lang) {
    const dic = lang === "en" ? EN : ES;

    textos.forEach(el => {
        const t = dic[el.dataset.i18n];
        if (t !== undefined) el.innerHTML = t;
    });
    arias.forEach(el => {
        const key = el.dataset.i18nAria;
        const t = lang === "en" ? EN[key] : ES["aria:" + key];
        if (t !== undefined) el.setAttribute("aria-label", t);
    });

    document.documentElement.lang = lang;
    document.title = dic["meta.title"];
    document.querySelector('meta[name="description"]').content = dic["meta.desc"];

    const btn = document.getElementById("lang-btn");
    btn.textContent = lang === "en" ? "ES" : "EN";
    btn.setAttribute("aria-label", lang === "en" ? "Cambiar a español" : "Switch to English");

    actualizarEnlaces(lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
}

/* Enlaces de Calendly y WhatsApp (según idioma) */
function actualizarEnlaces(lang) {
    document.querySelectorAll(".cal").forEach(a => {
        if (CONFIG.calendly) {
            a.href = CONFIG.calendly;
            a.target = "_blank";
            a.rel = "noopener";
        } else {
            a.href = "#contacto";
        }
    });
    document.querySelectorAll(".wa").forEach(a => {
        if (CONFIG.whatsapp) {
            a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(CONFIG.waTexto[lang]);
            a.target = "_blank";
            a.rel = "noopener";
        } else {
            a.href = "#contacto";
        }
    });
}

if (!CONFIG.calendly || !CONFIG.whatsapp) {
    console.warn("Gecp: faltan los enlaces de Calendly y/o WhatsApp en js/main.js (CONFIG).");
}

// Idioma inicial: ?lang=en|es en la URL, luego el guardado,
// y si no, inglés solo cuando el navegador está en inglés.
let guardado = null;
try { guardado = localStorage.getItem("lang"); } catch (e) {}
const deUrl = new URLSearchParams(location.search).get("lang");
const navegador = (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
const inicial = ["es", "en"].includes(deUrl) ? deUrl : (guardado || navegador);
aplicarIdioma(inicial);

document.getElementById("lang-btn").addEventListener("click", () => {
    aplicarIdioma(document.documentElement.lang === "en" ? "es" : "en");
});

/* ----------------------------------------------------------------
   4. MENÚ MÓVIL
   ---------------------------------------------------------------- */
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

function cerrarMenu() {
    menu.classList.remove("abierto");
    menuBtn.setAttribute("aria-expanded", "false");
}
menuBtn.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    menuBtn.setAttribute("aria-expanded", String(abierto));
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", cerrarMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarMenu(); });

/* Año del footer */
document.getElementById("year").textContent = new Date().getFullYear();
