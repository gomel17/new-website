---
title: "umowa.io — Инкубатор Предпринимательства"
description: "Польский онлайн-инкубатор предпринимательства для фрилансеров. Легальная работа без фирмы, счета, мгновенные выплаты."
seo:
  title: "umowa.io | Инкубатор Предпринимательства — Легальная работа без фирмы"
  description: "Создайте аккаунт, добавьте клиента, выставьте счёт и получите средства мгновенно. Без лишней бухгалтерии, без ZUS, 100% онлайн. Всего 299 PLN/мес."
sections:
  # ── HERO ──────────────────────────────────────────────
  - component: Hero
    headingPrefix: "Легальная работа без"
    headingCrossed: "фирмы"
    headingReplacement: "стресса!"
    body: "Создайте аккаунт, добавьте клиента, выставьте счёт и получите средства мгновенно. Без лишней бухгалтерии, без ZUS, 100% онлайн, 24/7."
    primaryCta: "Присоединиться к инкубатору"
    primaryHref: "#"
    magneticNote: "Всего 299 PLN/мес!"
    stats:
      - emoji: "🕒"
        label: "Доступен 24/7"
        rotation: "rotate(-4deg)"
        position: "stat-1"
        tape:
          width: "60px"
          height: "20px"
          position: "top: -10px; left: 50%; transform: translateX(-50%) rotate(-2deg);"
          rotation: "-2deg"
      - emoji: "💸"
        label: "Мгновенные выплаты"
        rotation: "rotate(6deg)"
        position: "stat-2"
        tape:
          width: "50px"
          height: "20px"
          position: "top: -10px; left: 10px; transform: rotate(15deg);"
          rotation: "15deg"
      - emoji: "₿"
        label: "Оплата в крипто (USDT)"
        rotation: "rotate(-2deg)"
        position: "stat-3"
        bg: "var(--sticky-warm)"
        tape:
          width: "70px"
          height: "20px"
          position: "top: -10px; left: 30%; transform: rotate(-5deg);"
          rotation: "-5deg"
      - emoji: "🛡️"
        label: "Безопасный процесс"
        rotation: "rotate(8deg)"
        position: "stat-4"
        tape:
          width: "40px"
          height: "15px"
          position: "top: -5px; right: 20px; transform: rotate(45deg);"
          rotation: "45deg"

  # ── BENTO GRID ────────────────────────────────────────
  - component: BentoGrid
    heading: "Инкубатор, переосмысленный заново"
    cards:
      - title: "Полное обслуживание 24/7"
        body: "Счета, платежи, балансы и выплаты доступны в любой момент в нашей панели."
      - title: "Мгновенные выплаты"
        body: "Автоматические выплаты одним нажатием – без лишних формальностей, напрямую на ваш счёт."
        highlightText: "без лишних формальностей"
      - title: "Оплата в крипто"
        body: "Рассчитывайтесь с зарубежными клиентами быстро и анонимно."
        vandalism:
          text: "USDT поддерживается!"
          rotation: "rotate(8deg)"
      - title: "Легализация без стресса"
        body: "Мы отправляем все документы, необходимые для легализации пребывания иностранцев."

  # ── HOW IT WORKS ──────────────────────────────────────
  - component: HowItWorks
    heading: "Процесс — простой и прозрачный"
    steps:
      - number: 1
        title: "Быстрая регистрация"
        body: "Анкета с удалённой онлайн-верификацией личности."
      - number: 2
        title: "Добавление клиентов"
        body: "Выставление и отправка счетов за секунды из нашей панели."
      - number: 3
        title: "Получение средств"
        body: "Платежи от клиентов и выплаты в PLN, EUR, USD и USDT."
    cta: "Начать сейчас"
    ctaHref: "#"

  # ── INVOICE MOCKUP ────────────────────────────────────
  - component: InvoiceMockup
    invoiceLabel: "Счёт // Предварительный просмотр"
    rows:
      - label: "Контрагент"
        value: "Remote Client Inc."
      - label: "Управление НДС"
        value: "Автоматическое"
        highlight: true
    totalLabel: "Сумма нетто"
    totalValue: "4 250 PLN"
    totalNote: "Ваши деньги!"
    heading: "Инкубатор, созданный экспертами."
    body: "Как создатели платформы payrolling.io, мы решили использовать наш опыт для создания самого удобного и технологически продвинутого инкубатора в Польше."

  # ── PERKS ─────────────────────────────────────────────
  - component: Perks
    heading: "Для кого umowa.io?"
    perks:
      - emoji: "💻"
        label: "Программисты B2B"
        rotation: "rotate(-1deg)"
      - emoji: "🎨"
        label: "Креативщики и фрилансеры"
        rotation: "rotate(1deg)"
      - emoji: "🌍"
        label: "Иностранцы в Польше"
        rotation: "rotate(-2deg)"

  # ── TRUST BOARD ───────────────────────────────────────
  - component: TrustBoard
    heading: "Нам доверяют"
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
    headingPrefix: "Всего"
    price: "299,- PLN"
    headingSuffix: "в месяц"
    body: "Никаких скрытых платежей. Прозрачные условия для каждого фрилансера."
    cta: "Записаться"
    ctaHref: "#"
---
