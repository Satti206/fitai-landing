import { motion } from "framer-motion";
import { Heart, Moon, Zap, TrendingUp } from "lucide-react";

const metrics = [
  { icon: Heart, label: "ЧСС покоя", value: "62", unit: "уд/мин", color: "text-red-400", bg: "bg-red-500/10" },
  { icon: Moon, label: "Сон", value: "7.5", unit: "ч", color: "text-blue-400", bg: "bg-blue-500/10" },
  { icon: Zap, label: "Активность", value: "74", unit: "%", color: "text-yellow-400", bg: "bg-yellow-500/10" },
];

const chartBars = [40, 65, 55, 80, 70, 90, 75];
const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function Biometrics() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Биометрика
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Тренировки, которые{" "}
              <span className="text-gradient">знают твоё тело</span>
            </h2>
            <p className="text-lg leading-relaxed text-zinc-400">
              FitAI анализирует данные Apple Health в реальном времени — частоту сердечных
              сокращений, качество сна и уровень физической активности.
            </p>
            <p className="leading-relaxed text-zinc-500">
              Плохо спал? Нагрузка снизится. Пульс в норме и отдохнул? AI добавит интенсивности.
              Твой план автоматически адаптируется каждый день.
            </p>

            <div className="flex flex-col gap-3">
              {[
                "Анализ ЧСС, сна и шагов через Apple Health",
                "Автоматическая корректировка нагрузки",
                "Рекомендации по восстановлению",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent/20">
                    <TrendingUp size={10} className="text-accent" />
                  </div>
                  <span className="text-sm text-zinc-300">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative"
          >
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-semibold text-white">Биометрика за неделю</span>
                <span className="text-xs text-zinc-500">Последние 7 дней</span>
              </div>

              <div className="mb-6 flex items-end gap-2 h-28">
                {chartBars.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex flex-1 flex-col items-center gap-1"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    style={{ transformOrigin: "bottom" }}
                  >
                    <div
                      className="w-full rounded-t-lg bg-accent/50"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-[10px] text-zinc-600">{days[i]}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mb-5 grid grid-cols-3 gap-3">
                {metrics.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div
                      key={m.label}
                      className={`flex flex-col gap-1 rounded-2xl ${m.bg} p-3`}
                    >
                      <Icon size={14} className={m.color} />
                      <span className={`text-base font-bold ${m.color}`}>
                        {m.value}
                        <span className="ml-0.5 text-xs font-normal">{m.unit}</span>
                      </span>
                      <span className="text-[10px] text-zinc-500">{m.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-accent/20 bg-accent/5 p-4">
                <div className="mb-2 text-xs font-medium text-accent">
                  Рекомендация AI на сегодня
                </div>
                <p className="text-sm text-zinc-300">
                  Восстановление 85% — рекомендуем среднюю интенсивность. Снизили объём
                  на 15% из-за качества сна 6.8 ч.
                </p>
              </div>
            </div>

            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
