"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  { label: "Избирате пакет", sub: "Разглеждате нашите оферти и избирате най-подходящия за вашия проект и бюджет." },
  { label: "Попълвате формуляр", sub: "Оставяте валиден телефон и/или имейл, за да можем да се свържем с вас." },
  { label: "Свързваме се с вас", sub: "Наш представител ще се свърже с вас в рамките на 24 часа." },
  { label: "Споделяте изисквания", sub: "Разказвате ни за вашата визия, бизнес и конкретни желания за сайта." },
  { label: "Подписваме договор", sub: "Изготвяме договор с ясни условия, обхват и срокове. Без изненади." },
  { label: "Изработваме сайта", sub: "Стартираме веднага след подписване. Срокът е от 2 до 4 седмици." },
];

const faqs = [
  { q: "Колко струва един сайт?", a: "Предлагаме три пакета — Старт (€200), Про (€250) и Премиум (€500+). Цената зависи от обема и сложността на проекта." },
  { q: "Колко бързо ще е готов сайтът?", a: "Стандартният срок е от 2 до 4 седмици след подписване на договора и получаване на всички материали." },
  { q: "Имам ли нужда от технически познания?", a: "Не. Ние се грижим за всичко техническо — хостинг, домейн, публикуване. Вие просто ни разказвате за вашия бизнес." },
  { q: "Мога ли да редактирам сайта сам след това?", a: "Да. Ще ви обясним как да правите основни промени. При по-мащабни обновления можете да се свържете с нас." },
  { q: "Какво ми е нужно да предоставя?", a: "Лого, снимки, текстове и идея за визията. Ако нямате някое от тях — помагаме и с това." },
  { q: "Предлагате ли поддръжка след пускане?", a: "Да, предлагаме опционална месечна поддръжка. Можем да обсъдим условията при подписване на договора." },
];

const RADIUS = 115;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ProcessSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const progress = (currentStep + 1) / steps.length;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const prev = () => setCurrentStep((s) => Math.max(0, s - 1));
  const next = () => setCurrentStep((s) => Math.min(steps.length - 1, s + 1));

  return (
    <section
      className="relative py-24 px-6"
      style={{ background: "#0A0F1E" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#3B7AE8] mb-2">Как работим</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F0F4FF] tracking-tight">Процесът</h2>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT: Process wheel */}
          <div className="flex flex-col items-center">
            {/* Ring */}
            <div className="relative flex items-center justify-center" style={{ width: 300, height: 300 }}>
              <svg
                width="300" height="300"
                viewBox="0 0 300 300"
                className="absolute inset-0"
                style={{ transform: "rotate(-90deg)" }}
              >
                <defs>
                  <linearGradient id="ringGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B7AE8" />
                    <stop offset="100%" stopColor="#3B7AE8" />
                  </linearGradient>
                </defs>
                {/* Track */}
                <circle
                  cx="150" cy="150" r={RADIUS}
                  fill="none"
                  stroke="rgba(240,244,255,0.07)"
                  strokeWidth="22"
                />
                {/* Progress */}
                <motion.circle
                  cx="150" cy="150" r={RADIUS}
                  fill="none"
                  stroke="url(#ringGrad2)"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  animate={{ strokeDashoffset: dashOffset }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                />
              </svg>

              {/* Center text */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center px-10" style={{ width: 300 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="flex flex-col items-center"
                  >
                    <span className="text-xs font-bold tracking-widest mb-2 tabular-nums" style={{ color: "#3B7AE8" }}>
                      {currentStep + 1}/{steps.length}
                    </span>
                    <p className="text-[#F0F4FF] text-lg font-bold leading-tight mb-2">
                      {steps[currentStep].label}
                    </p>
                    <p className="text-[#F0F4FF]/40 text-xs leading-relaxed">
                      {steps[currentStep].sub}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Arrow buttons */}
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={prev}
                disabled={currentStep === 0}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: currentStep === 0 ? "rgba(240,244,255,0.05)" : "rgba(240,244,255,0.09)",
                  border: "1px solid rgba(240,244,255,0.1)",
                  opacity: currentStep === 0 ? 0.4 : 1,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="#F0F4FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Dots */}
              <div className="flex items-center gap-1.5">
                {steps.map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setCurrentStep(i)}
                    animate={{
                      width: i === currentStep ? 20 : 6,
                      opacity: i <= currentStep ? 1 : 0.25,
                    }}
                    transition={{ duration: 0.3 }}
                    className="h-1.5 rounded-full"
                    style={{ background: i <= currentStep ? "#3B7AE8" : "rgba(240,244,255,0.3)" }}
                  />
                ))}
              </div>

              <button
                onClick={next}
                disabled={currentStep === steps.length - 1}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: currentStep === steps.length - 1 ? "rgba(240,244,255,0.05)" : "linear-gradient(135deg, #3B7AE8, #3B7AE8)",
                  border: "1px solid rgba(240,244,255,0.1)",
                  opacity: currentStep === steps.length - 1 ? 0.4 : 1,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke={currentStep === steps.length - 1 ? "#F0F4FF" : "#fff"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT: FAQ accordion */}
          <div id="faq" className="flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#3B7AE8] mb-2">Често задавани въпроси</p>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-full overflow-hidden"
                style={{ background: "rgba(240,244,255,0.04)", border: "1px solid rgba(240,244,255,0.08)" }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-[#F0F4FF] text-sm font-semibold pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: openFaq === i ? "#3B7AE8" : "rgba(240,244,255,0.08)" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M5 1v8M1 5h8" stroke={openFaq === i ? "#fff" : "#F0F4FF"} strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm text-[#F0F4FF]/50 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
