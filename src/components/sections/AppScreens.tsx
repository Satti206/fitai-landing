import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const screens = [
  {
    title: "Онбординг",
    bg: "from-accent/20 to-violet-900/30",
    content: (
      <div className="flex flex-col gap-3 p-5 pt-10">
        <div className="text-base font-bold text-white">Расскажи о себе</div>
        <div className="text-xs text-zinc-400">Шаг 1 из 4</div>
        <div className="mt-2 space-y-2">
          {["Похудеть", "Набрать массу", "Улучшить выносливость"].map((g, i) => (
            <div
              key={g}
              className={`rounded-xl border px-3 py-2.5 text-xs ${
                i === 0
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-zinc-700 text-zinc-400"
              }`}
            >
              {g}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Генерация",
    bg: "from-zinc-800 to-zinc-900",
    content: (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full bg-accent/30" />
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-accent">
            <span className="text-lg">⚡</span>
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-white">GPT-4o генерирует план</div>
          <div className="mt-1 text-xs text-zinc-500">~22 секунды</div>
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Готовый план",
    bg: "from-zinc-900 to-zinc-950",
    content: (
      <div className="flex flex-col gap-2.5 p-4 pt-10">
        <div className="text-xs font-bold text-white">Твой план готов ✓</div>
        <div className="space-y-2">
          {["Понедельник", "Среда", "Пятница"].map((day, i) => (
            <div key={day} className="rounded-xl border border-zinc-800 bg-zinc-800/50 p-2.5">
              <div className="mb-1 text-[10px] font-semibold text-accent">{day}</div>
              <div className="text-[10px] text-zinc-500">
                {i === 0 ? "Грудь + Трицепс · 6 упр." : i === 1 ? "Спина + Бицепс · 5 упр." : "Ноги · 7 упр."}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Профиль",
    bg: "from-violet-950/30 to-zinc-900",
    content: (
      <div className="flex flex-col gap-3 p-5 pt-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
            АМ
          </div>
          <div>
            <div className="text-xs font-bold text-white">Алексей</div>
            <div className="text-[10px] text-zinc-500">Средний уровень</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {[
            { label: "Тренировок", value: "24" },
            { label: "Планов", value: "8" },
            { label: "Дней подряд", value: "12" },
            { label: "Упражнений", value: "180" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-zinc-800/50 p-2 text-center">
              <div className="text-sm font-bold text-white">{s.value}</div>
              <div className="text-[9px] text-zinc-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function AppScreens() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  return (
    <section ref={sectionRef} className="overflow-hidden bg-zinc-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-3 text-sm font-medium uppercase tracking-widest text-accent"
          >
            Приложение
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Красиво. Быстро. Умно.
          </motion.h2>
        </div>

        <div className="hidden gap-6 lg:grid lg:grid-cols-4">
          {screens.map((screen, i) => (
            <ParallaxPhone key={screen.title} screen={screen} index={i} scrollYProgress={scrollYProgress} />
          ))}
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 lg:hidden" style={{ scrollSnapType: "x mandatory" }}>
          {screens.map((screen, i) => (
            <div key={screen.title} className="flex-shrink-0" style={{ scrollSnapAlign: "center" }}>
              <PhoneFrame screen={screen} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParallaxPhone({
  screen,
  index,
  scrollYProgress,
}: {
  screen: (typeof screens)[0];
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const offsets: [number, number][] = [[-20, 20], [-30, 30], [-15, 15], [-25, 25]];
  const [from, to] = offsets[index % offsets.length];
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);

  return (
    <motion.div style={{ y }}>
      <PhoneFrame screen={screen} index={index} />
    </motion.div>
  );
}

function PhoneFrame({
  screen,
  index,
}: {
  screen: (typeof screens)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex w-48 flex-col items-center gap-3 lg:w-auto"
    >
      <div
        className={`relative overflow-hidden rounded-[2.5rem] border-[6px] border-zinc-800 bg-gradient-to-b ${screen.bg} ring-1 ring-zinc-700`}
        style={{ width: "100%", aspectRatio: "9/19" }}
      >
        <div className="absolute left-1/2 top-0 z-10 h-5 w-20 -translate-x-1/2 rounded-b-xl bg-zinc-800" />
        {screen.content}
      </div>
      <span className="text-xs font-medium text-zinc-500">{screen.title}</span>
    </motion.div>
  );
}
