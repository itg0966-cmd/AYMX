"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  BrainCircuit,
  Check,
  ChevronLeft,
  Cloud,
  Code2,
  ExternalLink,
  Menu,
  MessageCircle,
  Monitor,
  Palette,
  Rocket,
  Settings,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "تطوير المواقع",
    description: "تصميم وتطوير مواقع ويب عصرية وسريعة ومتجاوبة مع جميع الأجهزة.",
  },
  {
    icon: Smartphone,
    title: "تطبيقات الهاتف",
    description: "تطوير تطبيقات Android و iOS بتجربة استخدام حديثة واحترافية.",
  },
  {
    icon: BrainCircuit,
    title: "الذكاء الاصطناعي",
    description: "حلول ذكية تساعدك على أتمتة أعمالك وتحسين تجربة المستخدم.",
  },
  {
    icon: Settings,
    title: "الأنظمة والبرمجيات",
    description: "أنظمة وبرمجيات مخصصة مصممة لتناسب احتياجات مشروعك.",
  },
  {
    icon: Palette,
    title: "تصميم UI/UX",
    description: "واجهات جذابة وسهلة الاستخدام تجمع بين الجمال والوظائف.",
  },
  {
    icon: Cloud,
    title: "الحلول السحابية",
    description: "حلول سحابية مرنة وآمنة وقابلة للتوسع مع نمو مشروعك.",
  },
];

const projects = [
  {
    number: "01",
    title: "StudyX",
    category: "منصة تعليمية",
    description:
      "منصة تعليمية ذكية تساعد الطلاب على الدراسة والمراجعة والاستفادة من تقنيات الذكاء الاصطناعي.",
  },
  {
    number: "02",
    title: "AYMX AI",
    category: "ذكاء اصطناعي",
    description:
      "حلول ذكاء اصطناعي تساعد الأفراد والشركات على أتمتة المهام وبناء تجارب رقمية ذكية.",
  },
  {
    number: "03",
    title: "Business System",
    category: "حلول أعمال",
    description:
      "أنظمة رقمية متكاملة تساعد الشركات على إدارة عملياتها وبياناتها بشكل أكثر كفاءة.",
  },
];

const stats = [
  ["+20", "مشروع مكتمل"],
  ["+10", "حلول تقنية"],
  ["100%", "اهتمام بالجودة"],
  ["24/7", "دعم مستمر"],
];

const whyUs = [
  ["01", "حلول مخصصة", "نبني الحل وفق احتياجات مشروعك وأهدافك."],
  ["02", "تقنيات حديثة", "نستخدم تقنيات حديثة لبناء منتجات قوية وقابلة للتطوير."],
  ["03", "جودة عالية", "نهتم بالتفاصيل والأداء وتجربة المستخدم."],
  ["04", "دعم مستمر", "نبقى معك بعد إطلاق المشروع ونساعدك على تطويره."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#030712] text-white"
    >
      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[150px]" />

        <div className="absolute left-[-200px] top-[650px] h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[150px]" />

        <div className="absolute left-[35%] top-[35%] h-[350px] w-[350px] rounded-full bg-cyan-500/5 blur-[120px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.035)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>

      {/* ================= NAVBAR ================= */}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/80 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          
          {/* Logo */}
          <a
            href="#"
            onClick={closeMenu}
            className="group flex items-center gap-2"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-blue-500/30 blur-lg transition group-hover:bg-blue-500/50" />

              <div className="relative text-3xl font-black tracking-[0.16em]">
                AY<span className="text-blue-500">M</span>X
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a
              href="#"
              className="text-blue-400 transition hover:text-white"
            >
              الرئيسية
            </a>

            <a
              href="#about"
              className="transition hover:text-blue-400"
            >
              من نحن
            </a>

            <a
              href="#services"
              className="transition hover:text-blue-400"
            >
              خدماتنا
            </a>

            <a
              href="#projects"
              className="transition hover:text-blue-400"
            >
              مشاريعنا
            </a>

            <a
              href="#contact"
              className="transition hover:text-blue-400"
            >
              تواصل معنا
            </a>
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/40 md:flex"
          >
            ابدأ مشروعك
            <ArrowLeft size={16} />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-200 transition hover:border-blue-500/40 hover:bg-blue-500/10 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden border-t border-white/10 bg-[#030712]/95 backdrop-blur-2xl transition-all duration-300 md:hidden ${
            menuOpen
              ? "max-h-[420px] opacity-100"
              : "max-h-0 border-t-0 opacity-0"
          }`}
        >
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {[
              ["#", "الرئيسية"],
              ["#about", "من نحن"],
              ["#services", "خدماتنا"],
              ["#projects", "مشاريعنا"],
              ["#contact", "تواصل معنا"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-white/5 py-4 text-gray-300 transition hover:text-blue-400"
              >
                {label}
                <ChevronLeft size={17} />
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 font-bold"
            >
              ابدأ مشروعك
              <Rocket size={17} />
            </a>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}

      <section className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-20">
        
        {/* Hero Text */}
        <div className="order-2 lg:order-1">
          
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
            </span>

            مرحبًا بك في AYMX
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
            نحول الأفكار
            <br />

            إلى{" "}
            <span className="bg-gradient-to-l from-blue-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
              حلول تقنية
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg sm:leading-9">
            في AYMX للتقنية والبرمجيات، نبني المواقع والتطبيقات والأنظمة
            والحلول الذكية التي تساعد الأفراد والشركات على صناعة مستقبل رقمي
            أفضل.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#services"
              className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 font-bold shadow-xl shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-600/40"
            >
              استكشف خدماتنا

              <ArrowLeft
                size={18}
                className="transition-transform group-hover:-translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-bold backdrop-blur transition duration-300 hover:border-blue-500/30 hover:bg-white/10"
            >
              <MessageCircle size={18} />
              تواصل معنا
            </a>
          </div>

          {/* Small trust line */}
          <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Check size={16} className="text-blue-400" />
              حلول مخصصة
            </div>

            <div className="flex items-center gap-2">
              <Check size={16} className="text-blue-400" />
              تقنيات حديثة
            </div>

            <div className="flex items-center gap-2">
              <Check size={16} className="text-blue-400" />
              دعم مستمر
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="order-1 flex items-center justify-center lg:order-2">
          <div className="relative flex h-[350px] w-[350px] items-center justify-center sm:h-[500px] sm:w-[500px]">
            
            {/* Rotating Rings */}
            <div className="absolute inset-5 rounded-full border border-blue-500/10" />

            <div className="absolute inset-10 rounded-full border border-blue-500/20 animate-[spin_20s_linear_infinite]" />

            <div className="absolute inset-20 rounded-full border border-purple-500/20 animate-[spin_14s_linear_infinite_reverse]" />

            {/* Glow */}
            <div className="absolute h-64 w-64 rounded-full bg-blue-600/20 blur-[90px] sm:h-80 sm:w-80" />

            {/* Main Logo Card */}
            <div className="relative flex h-56 w-56 flex-col items-center justify-center rounded-[38px] border border-blue-400/30 bg-white/[0.045] shadow-2xl shadow-blue-900/50 backdrop-blur-xl sm:h-72 sm:w-72">
              
              <div className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

              <div className="relative text-5xl font-black tracking-[0.12em] sm:text-7xl">
                AY<span className="text-blue-400">M</span>X
              </div>

              <div className="relative mt-3 text-[10px] tracking-[0.35em] text-gray-400 sm:text-xs">
                TECHNOLOGY & SOFTWARE
              </div>

              <Sparkles
                size={20}
                className="absolute right-7 top-7 text-blue-400/60"
              />

              <div className="absolute -bottom-5 h-10 w-40 rounded-full bg-blue-500/40 blur-2xl" />
            </div>

            {/* Floating Cards */}
            <div className="absolute right-0 top-16 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-blue-400 shadow-xl backdrop-blur-xl sm:right-3">
              <Code2 size={25} />
            </div>

            <div className="absolute bottom-16 left-0 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-purple-400 shadow-xl backdrop-blur-xl sm:left-3">
              <BrainCircuit size={25} />
            </div>

            <div className="absolute bottom-4 right-[25%] hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-400 backdrop-blur-xl sm:flex">
              Innovation • Technology
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}

      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([number, label], index) => (
            <div
              key={label}
              className={`p-8 text-center ${
                index !== stats.length - 1
                  ? "border-b border-white/10 lg:border-b-0 lg:border-l"
                  : ""
              }`}
            >
              <div className="text-4xl font-black text-blue-400">
                {number}
              </div>

              <div className="mt-2 text-sm text-gray-400">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="mx-auto max-w-7xl px-5 py-28 lg:px-8 lg:py-36"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          <div>
            <div className="mb-4 text-sm font-bold text-blue-400">
              من نحن
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              التقنية ليست مجرد كود،
              <br />

              إنها{" "}
              <span className="text-blue-400">
                حلول تصنع الفرق.
              </span>
            </h2>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-7 backdrop-blur-xl sm:p-9">
            <p className="text-base leading-8 text-gray-400 sm:text-lg sm:leading-9">
              AYMX هي علامة تقنية متخصصة في تطوير البرمجيات والحلول الرقمية.
              نركز على بناء منتجات سهلة الاستخدام، قوية، سريعة وقابلة للتوسع،
              مع الاهتمام بالتفاصيل من أول فكرة وحتى إطلاق المشروع.
            </p>

            <div className="mt-7 flex items-center gap-3 text-sm font-bold text-blue-400">
              <Sparkles size={18} />
              نبتكر التقنية، نبني المستقبل.
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section
        id="services"
        className="mx-auto max-w-7xl px-5 py-20 lg:px-8"
      >
        <div className="mb-14 text-center">
          <div className="mb-4 text-sm font-bold text-blue-400">
            خدماتنا
          </div>

          <h2 className="text-4xl font-black sm:text-5xl">
            حلول تقنية متكاملة
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            نقدم مجموعة متكاملة من الخدمات التقنية لمساعدتك على تحويل فكرتك
            إلى منتج حقيقي.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/[0.04] hover:shadow-2xl hover:shadow-blue-950/20"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-500/15">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="text-xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-blue-400">
                  اكتشف المزيد
                  <ArrowLeft
                    size={16}
                    className="transition-transform group-hover:-translate-x-1"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="mx-auto max-w-7xl px-5 py-28 lg:px-8 lg:py-36"
      >
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-4 text-sm font-bold text-blue-400">
              مشاريعنا
            </div>

            <h2 className="text-4xl font-black sm:text-5xl">
              أفكار تحولت إلى واقع
            </h2>
          </div>

          <p className="max-w-md leading-8 text-gray-400">
            نماذج من المنتجات والحلول التي نعمل عليها في AYMX.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] transition duration-300 hover:-translate-y-2 hover:border-blue-500/30"
            >
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950/70 via-[#07101f] to-purple-950/70">
                
                <div className="absolute h-40 w-40 rounded-full bg-blue-500/10 blur-[70px] transition group-hover:bg-blue-500/20" />

                <span className="relative text-8xl font-black text-white/5 transition duration-500 group-hover:scale-110 group-hover:text-blue-400/10">
                  {project.number}
                </span>

                <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-gray-400 backdrop-blur">
                  AYMX PROJECT
                </div>
              </div>

              <div className="p-7">
                <div className="mb-3 text-sm text-blue-400">
                  {project.category}
                </div>

                <h3 className="text-2xl font-black">
                  {project.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-400">
                  {project.description}
                </p>

                <button
                  type="button"
                  className="mt-6 flex items-center gap-2 text-sm font-bold text-blue-400 transition hover:text-blue-300"
                >
                  عرض المشروع
                  <ExternalLink size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= WHY AYMX ================= */}

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="rounded-[40px] border border-white/10 bg-white/[0.025] p-8 sm:p-12 lg:p-16">
          
          <div className="mb-14 text-center">
            <div className="mb-4 text-sm font-bold text-blue-400">
              لماذا AYMX؟
            </div>

            <h2 className="text-4xl font-black">
              لماذا تختارنا؟
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map(([number, title, description]) => (
              <div key={number} className="group">
                <div className="text-sm font-bold text-blue-500">
                  {number}
                </div>

                <h3 className="mt-4 text-xl font-bold transition group-hover:text-blue-400">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section
        id="contact"
        className="mx-auto max-w-7xl px-5 py-28 lg:px-8 lg:py-36"
      >
        <div className="relative overflow-hidden rounded-[40px] border border-blue-500/20 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent p-10 text-center sm:p-16">
          
          <div className="absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
              <Rocket size={30} />
            </div>

            <h2 className="text-4xl font-black sm:text-5xl">
              لديك فكرة؟
              <br />

              <span className="text-blue-400">
                دعنا نحولها إلى واقع.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
              أخبرنا عن مشروعك، وسنعمل معك لتحويل الفكرة إلى حل تقني حقيقي.
            </p>

            <a
              href="mailto:info@aymx.dev"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 font-bold shadow-xl shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-600/40"
            >
              ابدأ مشروعك الآن
              <ArrowUpLeft size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-4 lg:px-8">
          
          <div>
            <div className="text-3xl font-black tracking-[0.16em]">
              AY<span className="text-blue-500">M</span>X
            </div>

            <p className="mt-5 leading-8 text-gray-500">
              للتقنية والبرمجيات.
              <br />
              نبتكر التقنية، نبني المستقبل.
            </p>
          </div>

          <div>
            <h3 className="font-bold">روابط سريعة</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-500">
              <a href="#" className="transition hover:text-blue-400">
                الرئيسية
              </a>

              <a href="#about" className="transition hover:text-blue-400">
                من نحن
              </a>

              <a href="#services" className="transition hover:text-blue-400">
                خدماتنا
              </a>

              <a href="#projects" className="transition hover:text-blue-400">
                مشاريعنا
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">خدماتنا</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-500">
              <span>تطوير المواقع</span>
              <span>تطوير التطبيقات</span>
              <span>الذكاء الاصطناعي</span>
              <span>الأنظمة والبرمجيات</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold">تواصل معنا</h3>

            <div className="mt-5 space-y-3 text-sm text-gray-500">
              <p>info@aymx.dev</p>
              <p>+967 000 000 000</p>
              <p>اليمن</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-sm text-gray-600">
          © 2026 AYMX للتقنية والبرمجيات. جميع الحقوق محفوظة.
        </div>
      </footer>
    </main>
  );
}