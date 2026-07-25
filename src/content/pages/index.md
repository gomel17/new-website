---
title: "umowa.io — Inkubator Przedsiębiorczości"
description: "Polski inkubator przedsiębiorczości online dla freelancerów. Legalna praca bez firmy, faktury, natychmiastowe wypłaty."
seo:
  title: "umowa.io | Inkubator Przedsiębiorczości — Legalna praca bez firmy"
  description: "Załóż konto, dodaj klienta, wystaw fakturę i wypłać środki natychmiastowo. Bez zbędnej księgowości, bez ZUS-u, w 100% online. Tylko 299 PLN/msc."
sections:
  # ── HERO ──────────────────────────────────────────────
  - component: Hero
    headingPrefix: "Legalna praca bez"
    headingCrossed: "firmy"
    headingReplacement: "stresu!"
    body: "Załóż konto, dodaj klienta, wystaw fakturę i wypłać środki natychmiastowo. Bez zbędnej księgowości, bez ZUS-u, w 100% online. 24/7"
    primaryCta: "Dołącz do inkubatora"
    primaryHref: "#"
    magneticNote: "Tylko 299 PLN/msc!"
    stats:
      - emoji: "🕒"
        label: "Dostępny 24/7"
        rotation: "rotate(-4deg)"
        position: "stat-1"
        tape:
          width: "60px"
          height: "20px"
          position: "top: -10px; left: 50%; transform: translateX(-50%) rotate(-2deg);"
          rotation: "-2deg"
      - emoji: "💸"
        label: "Natychmiastowe wypłaty"
        rotation: "rotate(6deg)"
        position: "stat-2"
        tape:
          width: "50px"
          height: "20px"
          position: "top: -10px; left: 10px; transform: rotate(15deg);"
          rotation: "15deg"
      - emoji: "₿"
        label: "Płatności w Krypto (USDT)"
        rotation: "rotate(-2deg)"
        position: "stat-3"
        bg: "var(--sticky-warm)"
        tape:
          width: "70px"
          height: "20px"
          position: "top: -10px; left: 30%; transform: rotate(-5deg);"
          rotation: "-5deg"
      - emoji: "🛡️"
        label: "Bezpieczny proces zmiany"
        rotation: "rotate(8deg)"
        position: "stat-4"
        tape:
          width: "40px"
          height: "15px"
          position: "top: -5px; right: 20px; transform: rotate(45deg);"
          rotation: "45deg"

  # ── BENTO GRID ────────────────────────────────────────
  - component: BentoGrid
    heading: "Inkubator przemyślany na nowo"
    cards:
      - title: "Pełna obsługa 24/7"
        body: "Faktury, płatności, bilansy oraz wypłaty dostępne są w każdej chwili w naszym panelu."
      - title: "Momentalne wypłaty"
        body: "Automatyczne wypłaty jednym kliknięciem – bez zbędnych formalności, bezpośrednio na Twoje konto."
        highlightText: "bez zbędnych formalności"
      - title: "Płatności w Krypto"
        body: "Rozliczaj zlecenia z zagranicznymi klientami płynnie i anonimowo."
        vandalism:
          text: "USDT wspierane!"
          rotation: "rotate(8deg)"
      - title: "Legalizacja bez stresu"
        body: "Wysyłamy wszystkie dokumenty niezbędne do legalizacji pobytu obcokrajowców."

  # ── HOW IT WORKS ──────────────────────────────────────
  - component: HowItWorks
    heading: "Proces - Prosty oraz przejrzysty"
    steps:
      - number: 1
        title: "Szybka rejestracja"
        body: "Formularz ze zdalną weryfikacją tożsamości online."
      - number: 2
        title: "Dodanie klientów"
        body: "Wystawianie oraz wysłanie faktur w mgnieniu oka z naszego panelu."
      - number: 3
        title: "Otrzymanie środków"
        body: "Płatności od klientów oraz wypłaty w PLN, EUR, USD oraz USDT."
    cta: "Rozpocznij teraz"
    ctaHref: "#"

  # ── INVOICE MOCKUP ────────────────────────────────────
  - component: InvoiceMockup
    invoiceLabel: "Faktura // Podgląd"
    rows:
      - label: "Kontrahent"
        value: "Remote Client Inc."
      - label: "Zarządzanie VAT"
        value: "Automatyczne"
        highlight: true
    totalLabel: "Kwota netto"
    totalValue: "4,250 PLN"
    totalNote: "Twoja kasa!"
    heading: "Inkubator stworzony przez ekspertów."
    body: "Jako twórcy platformy payrolling.io postanowiliśmy wykorzystać nasze doświadczenie, aby stworzyć najbardziej przyjazny i technologicznie zaawansowany inkubator w Polsce."

  # ── PERKS ─────────────────────────────────────────────
  - component: Perks
    heading: "Dla kogo jest umowa.io?"
    perks:
      - emoji: "💻"
        label: "Programiści B2B"
        rotation: "rotate(-1deg)"
      - emoji: "🎨"
        label: "Twórcy i Freelancerzy"
        rotation: "rotate(1deg)"
      - emoji: "🌍"
        label: "Obcokrajowcy w Polsce"
        rotation: "rotate(-2deg)"

  # ── TRUST BOARD ───────────────────────────────────────
  - component: TrustBoard
    heading: "Zaufali nam"
    partners:
      - name: "Remote Expert"
        rotation: "rotate(-2deg)"
        tape:
          width: "60px"
          height: "20px"
          position: "top: -10px; left: 50%; transform: translateX(-50%) rotate(2deg);"
          rotation: "2deg"
      - name: "MyTu"
        rotation: "rotate(3deg)"
        bg: "var(--sticky-warm)"
        tape:
          width: "50px"
          height: "15px"
          position: "top: -5px; right: 10px; transform: rotate(45deg);"
          rotation: "45deg"
      - name: "WeTax"
        rotation: "rotate(-4deg)"
        fontFamily: "'Courier New', monospace"
      - name: "e100"
        rotation: "rotate(1deg)"
        tape:
          width: "80px"
          height: "20px"
          position: "top: -10px; left: 20px; transform: rotate(-5deg);"
          rotation: "-5deg"

  # ── PRICING ───────────────────────────────────────────
  - component: Pricing
    headingPrefix: "Tylko"
    price: "299,- PLN"
    headingSuffix: "miesięcznie"
    body: "Żadnych ukrytych opłat. Przejrzyste warunki dla każdego freelancera."
    cta: "Zapisz się"
    ctaHref: "#"
---
