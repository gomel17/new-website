/* ==========================================================================
   NAVIGATION DATA — umowa.io
   Data-driven menus. Nav.astro and Footer.astro iterate these arrays.
   Supports PL and RU locales.
   ========================================================================== */

export type Lang = "pl" | "ru";

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

/* ---- Header ---- */

export const headerLinks: Record<Lang, NavLink[]> = {
  pl: [
    { label: "Inkubator online", href: "#" },
    { label: "Baza wiedzy", href: "#" },
    { label: "Kim jesteśmy?", href: "#" },
  ],
  ru: [
    { label: "Онлайн-инкубатор", href: "#" },
    { label: "База знаний", href: "#" },
    { label: "Кто мы?", href: "#" },
  ],
};

export const headerActions: Record<
  Lang,
  { langToggle: NavLink; cta: NavLink }
> = {
  pl: {
    langToggle: { label: "RU", href: "/ru" },
    cta: { label: "Zapisz się na waitlistę", href: "#" },
  },
  ru: {
    langToggle: { label: "PL", href: "/" },
    cta: { label: "Записаться в waitlist", href: "#" },
  },
};

/* ---- Footer ---- */

export const companyInfo = {
  name: "umowa.io",
  legalName: "incorpme Sp. z o.o.",
  address: "ul. Świętojańska 15",
  city: "15-082 Białystok",
};

export const footerColumns: Record<Lang, FooterColumn[]> = {
  pl: [
    {
      title: "Oferta",
      links: [
        { label: "Inkubator IT", href: "#" },
        { label: "Dla obcokrajowców", href: "#" },
        { label: "Cennik", href: "#" },
      ],
    },
    {
      title: "Informacje",
      links: [
        { label: "Regulamin", href: "#" },
        { label: "Polityka prywatności", href: "#" },
        { label: "FAQ", href: "#" },
      ],
    },
    {
      title: "Kontakt",
      links: [
        { label: "kontakt@umowa.io", href: "mailto:kontakt@umowa.io" },
        { label: "+48 516 370 925", href: "tel:+48516370925" },
      ],
    },
  ],
  ru: [
    {
      title: "Услуги",
      links: [
        { label: "IT-инкубатор", href: "#" },
        { label: "Для иностранцев", href: "#" },
        { label: "Цены", href: "#" },
      ],
    },
    {
      title: "Информация",
      links: [
        { label: "Правила", href: "#" },
        { label: "Политика конфиденциальности", href: "#" },
        { label: "FAQ", href: "#" },
      ],
    },
    {
      title: "Контакты",
      links: [
        { label: "kontakt@umowa.io", href: "mailto:kontakt@umowa.io" },
        { label: "+48 516 370 925", href: "tel:+48516370925" },
      ],
    },
  ],
};

export const copyright: Record<Lang, string> = {
  pl: "© 2026 umowa.io – polski inkubator przedsiębiorczości od założycieli payrolling.io.",
  ru: "© 2026 umowa.io – польский инкубатор предпринимательства от основателей payrolling.io.",
};
