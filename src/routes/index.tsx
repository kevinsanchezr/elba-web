import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Cpu,
  HeartPulse,
  Menu,
  MonitorSmartphone,
  Radio,
  PlayCircle,
  X,
} from "lucide-react";

const team = {
  kevin: "rodriguezk@internet.ru",
  georgy: "Nagosha55@gmail.com",
};
const contactEmail = team.kevin;

type MailTemplate = { subject: string; request: string };

const mailTemplates = {
  finance: {
    subject: "ELBA: запрос финансовой модели и плана продаж",
    request: "Прошу направить финансовую модель ELBA и план продаж.",
  },
  investment: {
    subject: "ELBA: инвестиционный запрос",
    request:
      "Интересует инвестиционный запрос ELBA: сумма, этапы и условия участия. Прошу направить материалы.",
  },
  deck: {
    subject: "ELBA: запрос презентации проекта",
    request: "Прошу направить презентацию проекта ELBA.",
  },
  pilot: {
    subject: "ELBA: пилот в районной больнице",
    request:
      "Хотим обсудить пилот ELBA в нашей больнице / ФАП.\r\nРайон и медучреждение: [укажите]\r\nПримерное число пациентов после выписки: [укажите]",
  },
  contact: {
    subject: "ELBA: сотрудничество",
    request:
      "Хотим обсудить сотрудничество с командой ELBA.\r\nТема: [пилот / экспертиза / партнёрство]",
  },
} satisfies Record<string, MailTemplate>;

/** mailto: link to both founders with a subject and an editable body. */
function mailtoHref({ subject, request }: MailTemplate) {
  const body = [
    "Здравствуйте, Кевин и Георгий!",
    "",
    request,
    "",
    "Меня зовут [имя], я представляю [организация, должность].",
    "Контакты для связи: [телефон / e-mail]",
    "",
    "С уважением,",
    "[имя]",
  ].join("\r\n");
  return `mailto:${team.kevin},${team.georgy}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const images = {
  device: "/images/product/elba-device.webp",
  receiver: "/images/product/elba-with-receiver.webp",
  exploded: "/images/product/elba-exploded.webp",
  prototype: "/images/product/elba-prototype-trl2.webp",
  hands: "/images/scenes/paramedic-patient-hands.webp",
  flow: "/images/scenes/elba-flow-scheme.webp",
  patient: "/images/scenes/patient-elba-home.webp",
  family: "/images/scenes/elba-family.webp",
  maria: "/images/scenes/maria-rural-russia.webp",
  paperwork: "/images/scenes/doctor-paperwork.webp",
  dashboard: "/images/scenes/clinic-elba-dashboard.webp",
  village: "/images/places/village-yakutia.webp",
  turukhansk: "/images/places/turukhansk-hospital.webp",
  rokb: "/images/places/rokb-cardiocenter.webp",
  vestiVisit: "/images/press/vesti-fap-visit.webp",
  vestiLupekhina: "/images/press/vesti-lupekhina.webp",
  vestiTrishina: "/images/press/vesti-trishina.webp",
  conference: "/images/promotion/conference.webp",
  magazine: "/images/promotion/magazine-article.webp",
  meeting: "/images/promotion/meeting-chief-doctor.webp",
};
const partnerLogos = [
  ["/images/partners/leti-accelerator.webp", "Акселерационная программа стартапов ЛЭТИ"],
  ["/images/partners/tekhnologii-federal-project.webp", "Федеральный проект «Технологии»"],
  [
    "/images/partners/university-platform.webp",
    "Платформа университетского технологического предпринимательства",
  ],
];
const heroFrames = Array.from(
  { length: 10 },
  (_, index) => `/images/product/hero-frames/frame-${String(index + 1).padStart(2, "0")}.webp`,
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ELBA — мониторинг выписанных пациентов без интернета" },
      {
        name: "description",
        content:
          "Автономная интеллектуальная система мониторинга состояния пациентов: измерение дома, оценка риска на устройстве и передача по радио LoRa в медпункт без интернета.",
      },
      { property: "og:title", content: "ELBA — мониторинг выписанных пациентов без интернета" },
      {
        property: "og:description",
        content:
          "Измерение дома, результат в медпункте. Пульс, SpO₂ и температура, оценка риска на устройстве, LoRa вместо интернета.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ScrollHeroProduct() {
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heroFrames.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
    let frame = -1;
    let animationFrame = 0;
    const update = () => {
      const image = imageRef.current;
      if (!image || reducedMotion) return;
      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(window.innerHeight * 0.55, 320)),
      );
      const nextFrame = 9 - Math.round(progress * 9);
      if (nextFrame !== frame) {
        frame = nextFrame;
        image.src = heroFrames[nextFrame]!;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="hero-product-stage">
      <div className="hero-product-canvas">
        <div className="hero-video-label hero-video-label-left" aria-hidden="true">
          <Radio className="size-4" />
          <span>
            <small>Связь</small>LoRa · 868 МГц
          </span>
        </div>
        <div className="hero-video-label hero-video-label-right" aria-hidden="true">
          <Cpu className="size-4" />
          <span>
            <small>Оценка риска</small>TinyML · на устройстве
          </span>
        </div>
        <img
          ref={imageRef}
          className="hero-product-frame"
          src={heroFrames[9]!}
          alt="Устройство ELBA — от собранного корпуса до внутренней архитектуры"
        />
      </div>
    </div>
  );
}

const navLinks = [
  ["#problem", "Проблема"],
  ["#solution", "Решение"],
  ["#technology", "Технология"],
  ["#market", "Рынок"],
  ["#investors", "Инвесторам"],
  ["#roadmap", "Планы"],
];

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  const close = () => setOpen(false);
  return (
    <header
      className={`site-header${scrolled || open ? " is-solid" : ""}${open ? " is-open" : ""}`}
    >
      <div className="site-header-bar">
        <a href="#top" className="site-logo" aria-label="ELBA — наверх" onClick={close}>
          ELBA<span>.</span>
        </a>
        <nav className="site-nav" aria-label="Навигация">
          {navLinks.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <Link to="/dashboard">Демо</Link>
        </nav>
        <div className="site-header-actions">
          <a className="header-contact" href="#contact" onClick={close}>
            <span className="hidden sm:inline">Обсудить пилот</span>
            <span className="sm:hidden">Пилот</span>
            <ArrowRight className="size-4" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Мобильная навигация" hidden={!open}>
        {navLinks.map(([href, label]) => (
          <a key={href} href={href} onClick={close}>
            {label}
            <ArrowRight className="size-4" />
          </a>
        ))}
        <Link to="/dashboard" onClick={close}>
          Демо панели врача
          <ArrowRight className="size-4" />
        </Link>
      </nav>
    </header>
  );
}

function SectionHeading({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: React.ReactNode;
  text?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function Sources({ children }: { children: React.ReactNode }) {
  return <p className="stats-sources">{children}</p>;
}

const competitorColumns = [
  "Обычный контроль",
  "Health Check-Up",
  "Сбер­Здоровье",
  "РТ Доктис",
  "ПМП Ростех",
  "Current Health (США)",
  "Masimo SafetyNet (США)",
  "BioButton (США)",
  "ELBA",
];
type Cell = string | boolean;
const competitorRows: [string, Cell[]][] = [
  [
    "Канал связи",
    [
      "приём, звонок",
      "приложение, интернет",
      "приложение, интернет",
      "приложение, интернет",
      "платформа IoMT, интернет",
      "сотовый хаб",
      "Bluetooth → смартфон",
      "хаб Wi-Fi / 5G",
      "LoRa → ФАП",
    ],
  ],
  ["Автономность без сети", [false, false, false, false, false, false, false, false, true]],
  [
    "Мультипараметричность: ЧСС, SpO₂, t°",
    [false, false, false, "частично", false, true, "частично", "частично", true],
  ],
  ["Оценка риска в приборе", [false, false, false, false, false, false, false, false, true]],
  ["Аналитика (dashboard)", [false, true, true, true, true, true, true, true, true]],
  [
    "Целевой сегмент",
    [
      "очный приём",
      "АГ, дальние районы",
      "н/д",
      "хроники, ХОБЛ",
      "АГ, диабет, беременные",
      "после выписки, дом",
      "после операций, хроники",
      "палата и дом",
      "после выписки, ФАП",
    ],
  ],
  [
    "Стоимость на 1 пациента в мес.",
    [
      "приём и дорога",
      "–",
      "от 3,3 до 14,7 тыс. ₽ + подписка",
      "индивидуальный тариф",
      "–",
      "–",
      "–",
      "–",
      "≈ 2 300 ₽, без платы за связь",
    ],
  ],
];

function Index() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section id="top" className="hero-section relative pt-20">
        <div className="hero-shape" aria-hidden="true" />
        <div className="mx-auto grid max-w-[88rem] items-center gap-8 px-6 lg:grid-cols-[1fr_1fr] lg:px-10">
          <div className="hero-copy relative z-10 max-w-2xl animate-rise">
            <div className="hero-eyebrow">
              <span /> Автономная система мониторинга пациентов
            </div>
            <h1>
              <span className="hero-line">Измерение дома,</span>
              <br />
              результат <span className="hero-accent">в медпункте</span>
            </h1>
            <p>
              ELBA помогает районным больницам и сельским медпунктам наблюдать выписанных пациентов
              на дому — без интернета, без смартфона и без SIM-карты.
            </p>
            <div className="hero-actions">
              <a href="#solution">
                Как это работает <ArrowDown className="size-4" />
              </a>
              <a href="#video" className="hero-secondary">
                <PlayCircle className="size-5 text-primary" /> Смотреть видео · 1:21
              </a>
            </div>
            <div className="hero-facts">
              <div>
                <strong>Пульс · SpO₂ · t°</strong>
                <span>измерение дома</span>
              </div>
              <div>
                <strong>3 уровня риска</strong>
                <span>оценка на устройстве</span>
              </div>
              <div>
                <strong>LoRa → ФАП</strong>
                <span>данные по радио</span>
              </div>
            </div>
          </div>
          <ScrollHeroProduct />
        </div>
      </section>

      {/* Актуальность */}
      <section id="why-now" className="urgency-section">
        <div className="page-shell">
          <SectionHeading
            kicker="Актуальность"
            title="Почему сейчас: наблюдение на дому уже вошло в ОМС"
            text="Сердечно-сосудистые болезни — главная причина смертности, а государство уже оплачивает дистанционное наблюдение. Районы работают дистанционно, но там, где нет связи, данных о пациенте нет."
          />
          <div className="why-grid">
            {[
              [
                "Смертность",
                "44%",
                "смертей в России приходится на сердечно-сосудистые болезни. Ими болеет около четверти взрослых.",
              ],
              [
                "ФФОМС, 24.06.2026",
                "ОМС",
                "Мониторинг на дому при диабете и гипертонии включён в ОМС.",
              ],
              [
                "Приказ от 11.04.2025",
                "№ 193н",
                "С 01.09.2025 наблюдение за состоянием пациента входит в задачи телемедицины.",
              ],
            ].map(([label, value, text]) => (
              <article key={value} className="why-card">
                <span>{label}</span>
                <strong>{value}</strong>
                <p>{text}</p>
              </article>
            ))}
            <article className="why-remote">
              <span>Районы уже работают дистанционно</span>
              <div>
                <div>
                  <strong>119</strong>
                  <p>телемедицинских консультаций за 2025 г. в Туруханском округе</p>
                </div>
                <div>
                  <strong>388</strong>
                  <p>заявок из Арктики Якутии за 9 месяцев 2025 г.: 15% от 2 584 районных заявок</p>
                </div>
              </div>
            </article>
            <figure className="why-photo">
              <img
                src={images.hands}
                alt="Фельдшер держит за руки пожилую пациентку у сельского дома"
              />
            </figure>
          </div>
          <p className="stats-note">
            Задача больниц и ФАП: видеть динамику пациента после выписки.
          </p>
          <Sources>
            Источники: Минздрав и Росстат (через «Фармвестник», 25.11.2025); Приказ Минздрава России
            № 193н от 11.04.2025; ФФОМС (РИА Новости), 24.06.2026; доклад уполномоченного по правам
            КМН Красноярского края за 2025 г.; Минздрав России, 16.10.2025.
          </Sources>
        </div>
      </section>

      {/* Проблема */}
      <section id="problem" className="section-space">
        <div className="page-shell">
          <SectionHeading
            kicker="Проблематика"
            title={
              <>
                После выписки — <em>слепая зона</em>, за которую платит клиника
              </>
            }
            text="Как решают сейчас: приём в назначенный день, звонок фельдшера, бумажные записи, выездные бригады. Между приёмами данных нет."
          />
          <div className="stats-strip">
            {[
              [
                "Динамика не видна",
                "20–25%",
                "пациентов с ХСН возвращаются в стационар в течение 30 дней. Изменения замечают поздно, когда пациент уже тяжёлый.",
              ],
              [
                "Удалённость",
                "≈10 000",
                "населённых пунктов в России без качественной мобильной связи; 2,2 млрд человек в мире вовсе без сети.",
              ],
              [
                "Санкции ОМС",
                "75 тыс. ₽",
                "максимальный штраф за случай (летальный исход). Преждевременная выписка и возврат в течение 30 дней: неоплата случая.",
              ],
            ].map(([category, value, label]) => (
              <div key={category}>
                <span>{category}</span>
                <strong>{value}</strong>
                <p>{label}</p>
              </div>
            ))}
          </div>
          <p className="stats-note">
            Клиника отвечает за выписанного пациента юридически и рублём, а инструментов контроля
            вне стен без интернета у неё нет.
          </p>
          <Sources>
            Источники: Минздрав и Росстат; Приказы Минздрава № 193н, 168н, 231н; пост. Правительства
            РФ № 2188 от 29.12.2025 (расчёт штрафа: Кшт 3,0 × 24 923 ₽, летальный исход);
            TelecomDaily, 2025; МСЭ, Facts and Figures 2025; Frontiers in Digital Health, 2024 и
            Heart &amp; Lung, 2024.
          </Sources>

          <div className="voices-block">
            <div className="locations-intro">
              <p className="section-kicker">Голоса из посёлков</p>
              <h3>Где-то нет связи, где-то нет фельдшера</h3>
            </div>
            <div className="voices-grid">
              <figure className="voices-main">
                <img src={images.vestiVisit} alt="Приём в сельском медпункте" />
              </figure>
              {[
                [
                  images.vestiLupekhina,
                  "Наталья Лупехина, жительница деревни Татарск",
                  "Это ж не надо ехать в район и надо там целый день сидеть, а у нас автобусы не каждый день ходят.",
                ],
                [
                  images.vestiTrishina,
                  "Нина Тришина, старшая медсестра «Поезда здоровья»",
                  "Пациенты обращаются. Подается заявка медпунктами по наличию населения и кто нуждается в каких докторах.",
                ],
              ].map(([image, author, quote]) => (
                <figure key={author} className="voice-card">
                  <img src={image} alt={author} />
                  <blockquote>«{quote}»</blockquote>
                  <figcaption>{author}</figcaption>
                </figure>
              ))}
            </div>
            <Sources>Кадры: «Вести Смоленск», ГТРК Смоленск (05.06.2025).</Sources>
          </div>

          <div className="voices-block">
            <div className="locations-intro">
              <p className="section-kicker">Где больница теряет пациента после выписки</p>
              <h3>Наблюдение рвётся из-за места и связи</h3>
            </div>
            <div className="loss-grid">
              <figure>
                <img src={images.village} alt="Удалённый посёлок на Крайнем Севере" />
              </figure>
              {[
                [
                  "Связь",
                  "Фарково",
                  "Жители сообщили о необходимости подключения сотовой сети (поездка 12–16 октября 2025 года).",
                ],
                [
                  "Записи",
                  "Бумага",
                  "В обследованных посёлках часть медицинских карт ведётся на бумаге, а телемедицину ограничивает связь.",
                ],
                [
                  "Люди",
                  "Нет фельдшера",
                  "В Келлоге в докладе отмечено отсутствие фельдшера. Приёмник без человека задачу не решает.",
                ],
              ].map(([tag, title, text]) => (
                <article key={tag}>
                  <span>{tag}</span>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <Sources>
              Доклад уполномоченного по правам КМН Красноярского края за 2025 г., с. 17 и 110. Долю
              потерянных записей и минуты персонала на запись измерим в пилоте.
            </Sources>
          </div>
        </div>
      </section>

      {/* Решение */}
      <section id="solution" className="section-space section-divider">
        <div className="page-shell">
          <SectionHeading
            kicker="Решение"
            title="Измерение дома, результат в медпункте"
            text="Пациент измеряет показатели дома. Устройство само оценивает риск и передаёт данные по радио на приёмник в ФАП. Фельдшер и врач видят, кому звонить первым."
          />
          <div className="solution-steps solution-steps-4">
            {[
              [
                Activity,
                "01",
                "Измеряет",
                "Пульс, кислород в крови и температура. Голосом напоминает о замере. На устройстве экран и кнопка SOS.",
              ],
              [
                Cpu,
                "02",
                "Оценивает",
                "Встроенная нейронная сеть оценивает состояние пациента и присваивает цвет, указывающий на риск.",
              ],
              [
                Radio,
                "03",
                "Передаёт в медпункт",
                "Отправляет показатели по радио на приёмник. Интернет не нужен.",
              ],
              [
                MonitorSmartphone,
                "04",
                "Показывает врачу",
                "В журнале фельдшер видит время, показатели и приоритет. Врач решает, кому позвонить первым.",
              ],
            ].map(([Icon, number, title, text]) => {
              const StepIcon = Icon as typeof Activity;
              return (
                <article key={number as string}>
                  <span>{number as string}</span>
                  <StepIcon />
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </article>
              );
            })}
          </div>
          <figure className="flow-figure">
            <img
              className="flow-full"
              src={images.flow}
              alt="Схема ELBA: отправка сигнала из дома пациента, приём в ФАП, мониторинг и реагирование"
            />
            <div className="flow-panels">
              {[
                ["/images/scenes/elba-flow-send.webp", "Пациент отправляет сигнал с ELBA"],
                ["/images/scenes/elba-flow-fap.webp", "Приёмник в ФАП принимает данные по радио"],
                [
                  "/images/scenes/elba-flow-monitor.webp",
                  "Медработник видит приоритет и реагирует",
                ],
              ].map(([src, alt]) => (
                <img key={src} src={src} alt={alt} loading="lazy" />
              ))}
            </div>
          </figure>

          <div id="video" className="video-block">
            <div className="video-frame">
              <video
                controls
                playsInline
                preload="none"
                poster="/images/scenes/elba-video-poster.webp"
                aria-label="Видео: как ELBA следит за пациентами без интернета"
              >
                <source src="/videos/elba-how-it-works.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="video-copy">
              <p className="section-kicker">Видео · 1:21</p>
              <h3>Как ELBA следит за пациентами без интернета</h3>
              <p>
                Пациента выписали домой в посёлок, где нет сотовой сети и телемедицина не работает.
                За полторы минуты — весь путь данных от дома до фельдшерского пункта.
              </p>
              <ol>
                {[
                  "ELBA считывает пульс, SpO₂ и температуру",
                  "Нейросеть на устройстве присваивает код опасности",
                  "Пакет данных уходит по радио LoRa 868 МГц",
                  "Фельдшер видит «красных» пациентов первыми и успевает помочь",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="services-grid">
            <img src={images.receiver} alt="Устройство ELBA в руке и приёмник на стене медпункта" />
            <div>
              <p className="section-kicker">Ценность не только в измерениях</p>
              <h3>ELBA предоставляет больнице набор услуг</h3>
              <dl>
                {[
                  ["Устройства ELBA", "по числу пациентов (n); в базовом комплекте 10"],
                  ["Приёмник для ФАП", "рассчитан на n устройств, можно меньше"],
                  ["Датчики", "пульс, SpO₂, температура; давление в разработке, ЭКГ: в планах"],
                  ["Встроенный TinyML", "обрабатывает измерения и формирует итоговую картину"],
                  ["ПО для медицинского персонала", "журнал измерений и список по приоритету"],
                  ["Установка приёмника", "монтаж в медпункте"],
                  ["Подключение", "приёмник подключается к каналу связи до больницы"],
                ].map(([title, text]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <small>
                ELBA остаётся модульной платформой: кардиология — первый сценарий применения, а не
                ограничение системы.
              </small>
              <Link to="/dashboard" className="dashboard-demo-link">
                Открыть демо панели врача <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Технологическое ядро */}
      <section id="technology" className="system-section">
        <div className="page-shell">
          <SectionHeading
            kicker="Технологическое ядро"
            title="Оценка на устройстве и радио вместо интернета"
          />
          <div className="system-steps">
            {[
              [
                HeartPulse,
                "01",
                "Измерение",
                "Оптический датчик определяет пульс и кислород в крови по поглощению света.",
                "MAX30102 · DS18B20",
              ],
              [
                Cpu,
                "02",
                "Оценка на устройстве",
                "Малая нейросеть сравнивает показатели и ставит цвет риска. Облако не нужно.",
                "TinyML · ESP32-S3",
              ],
              [
                Radio,
                "03",
                "Радиосигнал",
                "Радиосигнал LoRa идёт далеко при малой мощности. Дальность предстоит проверить.",
                "LoRa · 868 МГц",
              ],
              [
                Building2,
                "04",
                "Приём в медпункте",
                "Приёмник сохраняет запись. Для передачи дальше в больницу нужен доступный канал.",
                "шлюз · microSD",
              ],
            ].map(([Icon, number, title, text, tech]) => {
              const StepIcon = Icon as typeof HeartPulse;
              return (
                <article key={number as string}>
                  <div>
                    <span>{number as string}</span>
                    <StepIcon />
                  </div>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                  <small>{tech as string}</small>
                </article>
              );
            })}
          </div>
          <p className="stats-note">
            Устройство нативно оценивает риск и передаёт пакет данных по радиоканалу — пациенту не
            нужны ни смартфон, ни SIM-карта, ни интернет.
          </p>
          <div className="architecture-grid trl-card">
            <div className="trl-images">
              <figure>
                <img src={images.prototype} alt="Первый корпус ELBA, напечатанный на 3D-принтере" />
                <figcaption>TRL 2: сборная модель</figcaption>
              </figure>
              <figure>
                <img src={images.exploded} alt="Компоненты устройства ELBA" />
                <figcaption>TRL 3: итоговый, протестированный продукт</figcaption>
              </figure>
            </div>
            <div>
              <p className="section-kicker">Уровень готовности технологии</p>
              <h3>От TRL 2 к TRL 3: следующий этап ELBA</h3>
              <div className="trl-steps">
                <article>
                  <span>TRL 2 · Текущий статус</span>
                  <p>
                    Определены архитектура, датчики и радиомодуль LoRa. Электронные узлы собраны и
                    запрограммированы. Первый корпус напечатан на 3D-принтере, испытания ещё не
                    проводились.
                  </p>
                </article>
                <article>
                  <span>TRL 3 · Ближайшая цель</span>
                  <p>
                    Собрать устройство в напечатанном корпусе и приёмник. На стенде проверить ЧСС,
                    SpO₂, температуру, передачу LoRa, запись данных и TinyML. Затем измерить
                    дальность связи на местности.
                  </p>
                  <strong>Результат: работающий макет и протокол испытаний.</strong>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ценностное предложение */}
      <section id="value" className="section-space">
        <div className="page-shell">
          <SectionHeading
            kicker="Ценностное предложение"
            title="ELBA: мониторинг выписанных пациентов без интернета"
            text="ELBA помогает региональным больницам и медпунктам непрерывно контролировать выписанных пациентов на дому, без интернета и без смартфонов."
          />
          <dl className="value-table">
            {[
              [
                "Для кого",
                "Районные больницы (ЦРБ) и сельские медпункты (ФАП), которым нужно отслеживать состояние выписанных пациентов в зонах без стабильной связи.",
              ],
              [
                "Что это",
                "Автономный комплекс удалённого мониторинга: устройство у пациента (пульс, SpO₂, температура) и приёмник на ФАП, данные идут по радио LoRa.",
              ],
              [
                "Что даёт",
                "Избавляет от лишних выездов медперсонала и разрывов в наблюдении между очными приёмами, снижает расходы на рецидивы, повторные госпитализации и санкции ОМС.",
              ],
              [
                "Как работает",
                "Устройство само оценивает риск (3 уровня) и передаёт данные по радио до ФАП: врач получает готовый список пациентов по приоритету вместе с их медицинскими данными, интернет не нужен.",
              ],
              [
                "В отличие от аналогов",
                "Аналоги зависят от интернета и смартфонов, измеряют лишь один показатель, требуют громоздких телемед-чемоданов или медперсонала рядом для анализа состояния.",
              ],
            ].map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <Sources>
            Дальность связи и точность оценки риска предстоит проверить. Снижение повторных
            госпитализаций и санкций ОМС: гипотеза, проверяется в пилоте.
          </Sources>

          <div className="value-grid mt-16">
            {[
              [
                images.patient,
                "Пациент",
                "После выписки остаётся дома один, до врача далеко, связи нет.",
                "Измеряет показатели дома и ничего не покупает. Голос напоминает о замере, есть кнопка SOS.",
              ],
              [
                images.paperwork,
                "Фельдшер ФАП",
                "Узнаёт о пациенте по звонку или из бумажных записей.",
                "Видит в журнале время измерения, показатели и приоритет без интернета.",
              ],
              [
                images.dashboard,
                "Врач и главный врач ЦРБ",
                "Не видит динамику между приёмами и замечает ухудшение поздно.",
                "Получает список пациентов по приоритету и решает, кому позвонить первым.",
              ],
            ].map(([image, title, before, after]) => (
              <article key={title}>
                <h3>{title}</h3>
                <img src={image} alt={title} />
                <div>
                  <span>Сегодня</span>
                  <p>{before}</p>
                  <span>С ELBA</span>
                  <strong>{after}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Клиент и стейкхолдеры */}
      <section id="client" className="urgency-section">
        <div className="page-shell">
          <SectionHeading
            kicker="Целевая аудитория и стейкхолдеры"
            title="Районная больница хочет видеть пациента"
            text="Один посёлок. Один ФАП. Один приёмник. Сегодня данные между приёмами приходят по звонку или на бумаге. С ELBA медработник видит время измерения, показатели и приоритет без интернета."
          />
          <div className="client-grid">
            <figure>
              <img src={images.turukhansk} alt="Туруханская районная больница, Красноярский край" />
              <figcaption>
                Туруханская районная больница, Красноярский край. Фото: Минздрав Красноярского края.
              </figcaption>
            </figure>
            <div>
              <h3>Портрет идеальной клиники</h3>
              <dl className="portrait-list">
                {[
                  ["Кто", "Районная больница, к которой относятся несколько ФАП"],
                  ["Где", "Посёлок без сотовой связи и без дороги с твёрдым покрытием"],
                  ["Кто следит", "Фельдшер ФАП проверяет журнал, врач ЦРБ решает, кому звонить"],
                  ["Кто решает", "Главный врач ЦРБ, согласует региональный Минздрав"],
                  [
                    "Что получает",
                    "Врач видит состояние выписанных пациентов и решает, кому позвонить первым",
                  ],
                ].map(([title, text]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <p className="stats-note">
                Идеальный кандидат: Туруханская РБ (ЦРБ с ФАП без связи).
              </p>
            </div>
          </div>

          <div className="table-block">
            <h3>Сценарий организации работы и принятия решений</h3>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Стейкхолдер</th>
                    <th>Как участвуют в системе</th>
                    <th>Влияние</th>
                    <th>Роль</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Росздравнадзор, ГКРЧ",
                      "Регистрация медизделия и разрешения на частоты 868 МГц",
                      "Высокое",
                      "Регулятор / доступ",
                    ],
                    [
                      "Региональный Минздрав",
                      "Согласуют бюджет пилота и маршрутизацию пациентов после выписки",
                      "Высокое",
                      "Заказчик / бюджет",
                    ],
                    [
                      "Главный врач ЦРБ",
                      "Принимает решение о закупке для района и выбирает ФАП для пилота",
                      "Высокое",
                      "ЛПР / платит",
                    ],
                    [
                      "Врач-кардиолог",
                      "Отслеживает динамику группы риска, решает, кому звонить и менять терапию",
                      "Среднее",
                      "Врач-куратор",
                    ],
                    [
                      "Фельдшер ФАП",
                      "Контролирует журнал и тревожные сигналы на шлюзе между приёмами",
                      "Высокое",
                      "Оператор на месте",
                    ],
                    [
                      "Пациент",
                      "Измеряет показатели дома, ничего не покупает",
                      "Низкое",
                      "Пользователь",
                    ],
                  ].map(([who, how, impact, role]) => (
                    <tr key={who}>
                      <th scope="row">{who}</th>
                      <td>{how}</td>
                      <td>
                        <span className={`impact impact-${impact}`}>{impact}</span>
                      </td>
                      <td>{role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="stats-note">
              Модель B2G: продаём ЦРБ готовый программно-аппаратный комплекс. Оплата из бюджета
              больницы или Минздрава.
            </p>
            <Sources>
              Доклад уполномоченного по правам КМН Красноярского края за 2025 г. Участие больницы в
              пилоте предстоит согласовать.
            </Sources>
          </div>
        </div>
      </section>

      {/* Конкуренты и рынок */}
      <section id="market" className="section-space">
        <div className="page-shell">
          <SectionHeading
            kicker="Конкуренты и аналоги. Рынок"
            title="Аналоги требуют связь, ELBA передаёт по радио"
            text="Аналоги работают только с интернетом. ELBA передаёт данные по радио и оценивает риск на самом приборе."
          />
          <div className="table-scroll">
            <table className="data-table compare-table">
              <thead>
                <tr>
                  <th>Критерий сравнения</th>
                  {competitorColumns.map((column) => (
                    <th key={column} className={column === "ELBA" ? "is-elba" : ""}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competitorRows.map(([criterion, cells]) => (
                  <tr key={criterion}>
                    <th scope="row">{criterion}</th>
                    {cells.map((cell, index) => (
                      <td
                        key={competitorColumns[index]}
                        className={index === cells.length - 1 ? "is-elba" : ""}
                      >
                        {cell === true ? (
                          <Check className="cell-yes" aria-label="да" />
                        ) : cell === false ? (
                          <X className="cell-no" aria-label="нет" />
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="stats-sources">
            Ещё один аналог, уже в ОМС: «Персональные медицинские помощники» (НПП «Исток», Ростех),
            гипертония и диабет. Приборы пациента и мобильное приложение передают данные врачу в
            реальном времени (ComNews, 20.07.2026).
          </p>

          <div className="sovereignty-grid">
            <article>
              <p className="section-kicker">Наше и работает локально</p>
              <ul>
                <li>Встроенное ПО устройства и оценка риска (малая нейросеть)</li>
                <li>Журнал медпункта: записи хранятся на приёмнике</li>
                <li>Передача до приёмника по радио: без мобильной сети и без зарубежного облака</li>
              </ul>
            </article>
            <article>
              <p className="section-kicker">Пока зарубежное</p>
              <ul>
                <li>Микроконтроллер и датчики: ESP32-S3, MAX30102, DS18B20</li>
                <li>Сборка серии: поставщик не выбран; ПО, прошивка и журнал остаются нашими</li>
              </ul>
            </article>
          </div>
          <p className="stats-note">
            Технологический суверенитет: ПО, данные и журнал под нашим контролем. Замещение
            компонентов оценим после испытаний.
          </p>
        </div>
      </section>

      {/* Инвесторам */}
      <section id="investors" className="section-space">
        <div className="page-shell">
          <div className="investor-panel">
            <div>
              <p className="section-kicker">Инвесторам и партнёрам</p>
              <h2>Бизнес-модель и финансы — по запросу</h2>
              <p>
                Модель B2G: районная больница или региональный заказчик покупает готовый
                программно-аппаратный комплекс — 10 ELBA, приёмник и ПО — и сервисную поддержку.
                Пациент ничего не покупает.
              </p>
              <p>
                Финансовую модель, план продаж, оценку рынка, риски и инвестиционный запрос отправим
                по запросу.
              </p>
            </div>
            <div className="investor-actions">
              {(
                [
                  ["Финансовая модель и план продаж", mailTemplates.finance],
                  ["Инвестиционный запрос", mailTemplates.investment],
                  ["Презентация проекта", mailTemplates.deck],
                  ["Обсудить пилот в больнице", mailTemplates.pilot],
                ] as const
              ).map(([label, template], index) => (
                <a
                  key={label}
                  className={index === 0 ? "is-primary" : ""}
                  href={mailtoHref(template)}
                >
                  <span>{label}</span>
                  <ArrowUpRight className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Дорожная карта */}
      <section id="roadmap" className="section-space">
        <div className="page-shell">
          <SectionHeading
            kicker="Планы развития"
            title="Дорожная карта: от разработки к продажам"
            text="Единый сценарий: производство в России. Месяцы отсчитываются от старта проекта, календарные даты зависят от начала финансирования."
          />
          <div className="roadmap-grid">
            {[
              [
                "Месяцы 1–6",
                "Разработка",
                [
                  "Корпус: FreeCAD и 3D-печать; плата, приёмник и модуль давления; ПО: оценка риска и журнал; стенд и дальность LoRa",
                  "Встречи с главврачами ЦРБ, письма о намерениях; первая площадка: Туруханская РБ",
                  "Старт регистрации медизделия; защита ПО и прошивки",
                ],
              ],
              [
                "Месяцы 7–12",
                "Регистрация и поставки",
                [
                  "Испытания для регистрации; после неё первые установки: 10 ELBA и приёмник на больницу",
                  "Первые договоры с больницами после регистрации",
                  "Заключения экспертов (не менее 5); регистрация к 10-му месяцу; первые продажи в 11-м",
                ],
              ],
              [
                "Год 2",
                "Серийный выпуск",
                [
                  "Выпуск первой партии устройств и приёмника",
                  "Расширение на новые районные больницы",
                  "Регистрация медизделия завершена",
                ],
              ],
              [
                "Годы 3–5",
                "Масштабирование",
                [
                  "Оптимизация ПО и сервиса для большего числа больниц",
                  "Цель — 80 районных больниц к 5-му году",
                  "Сервис и поддержка для сети районных больниц",
                ],
              ],
            ].map(([period, title, items]) => (
              <article key={period as string}>
                <span>{period as string}</span>
                <h3>{title as string}</h3>
                <dl>
                  {(items as string[]).map((item, index) => (
                    <div key={index}>
                      <dt>{["Техника", "Продажи", "Организация"][index]}</dt>
                      <dd>{item}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Пилот */}
      <section id="pilot" className="urgency-section">
        <div className="page-shell">
          <SectionHeading
            kicker="Партнёры и пилот"
            title="С чего начать наблюдение после выписки"
            text="Предлагаемый пилот: после выписки пациент измеряет показатели дома, а районный медпункт проверяет записи между приёмами."
          />
          <div className="pilot-grid">
            <article>
              <img src={images.rokb} alt="Кардиохирургический центр РОКБ" />
              <div>
                <p className="section-kicker">Клинический центр</p>
                <h3>Кардиохирургический центр РОКБ</h3>
                <div className="pilot-stats">
                  <div>
                    <strong>&gt;1 700</strong>
                    <span>
                      пациентов в год поликлиника кардиоцентра обследует и готовит к операции
                    </span>
                  </div>
                  <div>
                    <strong>в 1,5 раза</strong>
                    <span>
                      выше расчётной нагрузки: поликлиника рассчитана на 300 посещений в день
                    </span>
                  </div>
                </div>
                <small>
                  Источник и фото: Ростовская областная клиническая больница. Участие центра в
                  пилоте предстоит согласовать.
                </small>
              </div>
            </article>
            <article>
              <img src={images.turukhansk} alt="Туруханская районная больница" />
              <div>
                <p className="section-kicker">Первая площадка</p>
                <h3>Туруханская районная больница</h3>
                <p>
                  Врачу нужны измерения между приёмами. Если пациент живёт в посёлке с перебоями
                  связи, фельдшеру приходится отдельно выяснять, есть ли свежие данные. Первый пилот
                  предлагаем обсудить с районной больницей и одним сельским медпунктом.
                </p>
                <small>
                  Фото: Минздрав Красноярского края. Туруханская РБ рассматривается как кандидат для
                  пилота.
                </small>
              </div>
            </article>
          </div>
          <p className="stats-note">
            В Якутии около 80% телемедицинских консультаций проходят с центральными районными
            больницами. Это звено предлагаем для пилота.
          </p>
        </div>
      </section>

      {/* Продвижение */}
      <section id="promotion" className="section-space">
        <div className="page-shell">
          <SectionHeading
            kicker="Продвижение проекта"
            title="Как больницы узнают об ELBA"
            text="Приоритет на старте: адресные обращения к больницам и участие в профильных медицинских мероприятиях."
          />
          <div className="promo-grid">
            {[
              [
                images.conference,
                "Конференции",
                "Медицинские конференции и отраслевые форумы",
                "Доклады, стенды, демонстрация прототипа",
                "Знакомство с ELBA",
              ],
              [
                images.magazine,
                "Профильные СМИ",
                "Медицинские журналы и отраслевые порталы",
                "Экспертные статьи, интервью, публикации",
                "Профессиональный охват",
              ],
              [
                images.meeting,
                "Прямые контакты",
                "Главврачи и руководители медицинских организаций",
                "Адресные письма, звонки, личные встречи",
                "Назначить встречу",
              ],
              [
                images.receiver,
                "Региональные каналы",
                "Региональные Минздравы, профильные совещания",
                "Концепция пилота, смета и план проверки",
                "Контакты с регионами",
              ],
            ].map(([image, title, where, how, goal]) => (
              <article key={title}>
                <img src={image} alt={title} />
                <div>
                  <h3>{title}</h3>
                  <p>{where}</p>
                  <p>{how}</p>
                  <span>Цель: {goal}</span>
                </div>
              </article>
            ))}
          </div>
          <Sources>
            Как оцениваем: считаем отклики, встречи и запросы на пилот. Каналы запланированы,
            результаты не подтверждены.
          </Sources>
        </div>
      </section>

      <section className="closing-section">
        <div className="page-shell closing-grid">
          <img src={images.family} alt="Пожилая пациентка с семьёй и устройством ELBA" />
          <div>
            <p className="section-kicker">Миссия</p>
            <h2>Здоровье не должно зависеть от того, где человек живёт.</h2>
            <p>
              «Целью проекта ELBA является предоставление равных возможностей для мониторинга
              здоровья людям, не имеющим стабильного доступа к интернету».
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section-space contact-section">
        <div className="page-shell">
          <div className="contact-card">
            <div>
              <p className="section-kicker">Пилот и партнёрство</p>
              <h2>Обсудим пилот в районной больнице и ФАП</h2>
              <p>
                Ищем площадку для первого пилота, экспертов по радиочастоте 868 МГц, кардиологии и
                регистрации медизделий.
              </p>
            </div>
            <a href={mailtoHref(mailTemplates.contact)}>
              Написать команде <ArrowRight className="size-4" />
            </a>
          </div>
          <p className="mail-fallback">
            Откроется ваше почтовое приложение с готовым письмом — его можно отредактировать перед
            отправкой. Если оно не открылось, напишите на{" "}
            <a href={`mailto:${team.kevin}`}>{team.kevin}</a> и{" "}
            <a href={`mailto:${team.georgy}`}>{team.georgy}</a>.
          </p>
          <p className="status-note">
            <strong>Текущий статус: TRL 2.</strong> Архитектура, датчики и радиомодуль определены,
            электронные узлы собраны, первый корпус напечатан. Испытаний пока нет: дальность связи и
            точность оценки риска предстоит проверить. Клиническая эффективность не установлена.
          </p>
        </div>
      </section>

      <footer id="team" className="site-footer">
        <div className="page-shell">
          <div className="footer-grid">
            <div className="footer-brand">
              <strong>
                ELBA<span>.</span>
              </strong>
              <p>Автономная интеллектуальная система мониторинга состояния пациентов</p>
              <div className="partners-row" aria-label="Программы и партнёры">
                {partnerLogos.map(([src, alt]) => (
                  <img key={src} src={src} alt={alt} />
                ))}
              </div>
            </div>
            <div>
              <h3>Команда</h3>
              <ul>
                <li>
                  <span>Кевин Алехандро Родригес Санчес</span>
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </li>
                <li>
                  <span>Георгий Новиков</span>
                  <a href={`mailto:${team.georgy}`}>{team.georgy}</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Программа</h3>
              <ul>
                <li>
                  <span>Роман Семенов</span>
                  <small>Наставник</small>
                </li>
                <li>
                  <span>Елена Стукалова</span>
                  <small>Трекер</small>
                </li>
              </ul>
            </div>
            <div>
              <h3>Разделы</h3>
              <ul className="footer-links">
                <li>
                  <a href="#solution">Решение</a>
                </li>
                <li>
                  <a href="#technology">Технология</a>
                </li>
                <li>
                  <a href="#pilot">Пилот</a>
                </li>
                <li>
                  <a href="#investors">Инвесторам</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ELBA · Стартапы ЛЭТИ · elba.com.ru</span>
            <a href="#top">Наверх ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
