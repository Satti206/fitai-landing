import { motion } from "framer-motion";
import { Apple, Play, Sparkles } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="bg-grid absolute inset-0 opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-950" />
      <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className="flex flex-col items-start gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={item}>
              <Badge>
                <Sparkles size={12} />
                Powered by GPT-4o
              </Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Тренировки,{" "}
              <span className="text-gradient">созданные AI</span>{" "}
              специально для тебя
            </motion.h1>

            <motion.p variants={item} className="max-w-lg text-lg leading-relaxed text-zinc-400">
              Укажи цель, уровень и доступные дни — GPT-4o сгенерирует персональный план
              за 22 секунды. С видео для каждого упражнения и адаптацией под твою биометрику.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg" icon={<Apple size={18} />}>
                Скачать для iOS
              </Button>
              <Button variant="ghost" size="lg" icon={<Play size={16} />}>
                Смотреть демо
              </Button>
            </motion.div>

            <motion.div variants={item} className="flex items-center gap-4 text-sm text-zinc-600">
              <span>Бесплатно</span>
              <span>·</span>
              <span>iOS 15+</span>
              <span>·</span>
              <span>Без подписки для старта</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <IPhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function IPhoneMockup() {
  return (
    <div className="relative">
      <div className="relative mx-auto w-[280px] overflow-hidden rounded-[3rem] border-[8px] border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/60 ring-1 ring-zinc-700 sm:w-[300px]">
        <div className="absolute left-1/2 top-0 z-10 h-7 w-28 -translate-x-1/2 rounded-b-2xl bg-zinc-800" />

        <div className="flex h-[560px] flex-col bg-zinc-900">
          <div className="flex flex-col gap-3 p-5 pt-10">
            <div className="text-xs font-medium text-zinc-500">Привет, Алексей 👋</div>
            <div className="text-lg font-bold text-white">Твой план на сегодня</div>

            <div className="rounded-2xl bg-accent/10 p-4 ring-1 ring-accent/20">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-accent">Понедельник</span>
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
                  Грудь + трицепс
                </span>
              </div>
              {["Жим штанги лёжа", "Разводка гантелей", "Отжимания на брусьях"].map(
                (ex, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 border-t border-zinc-800 py-2 first:border-0"
                  >
                    <div className="h-8 w-8 flex-shrink-0 rounded-lg bg-zinc-800" />
                    <div>
                      <div className="text-xs font-medium text-zinc-200">{ex}</div>
                      <div className="text-xs text-zinc-500">4 × 10 повт.</div>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="rounded-2xl bg-zinc-800 p-3">
              <div className="mb-2 text-xs font-medium text-zinc-400">Биометрика сегодня</div>
              <div className="flex gap-3">
                {[
                  { label: "ЧСС", value: "68", unit: "уд/мин" },
                  { label: "Сон", value: "7.5", unit: "ч" },
                  { label: "Шаги", value: "4.2k", unit: "" },
                ].map((m) => (
                  <div key={m.label} className="flex flex-1 flex-col items-center gap-0.5">
                    <span className="text-sm font-bold text-white">{m.value}</span>
                    <span className="text-[10px] text-zinc-500">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-around border-t border-zinc-800 px-4 py-3">
            {["Сегодня", "История", "Профиль"].map((tab) => (
              <div
                key={tab}
                className={`text-xs ${tab === "Сегодня" ? "font-semibold text-accent" : "text-zinc-600"}`}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-violet-500/10 blur-2xl" />
    </div>
  );
}
