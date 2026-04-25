import { motion } from "framer-motion";
import { Apple } from "lucide-react";
import { Button } from "../ui/Button";

export function CtaBanner() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 px-8 py-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-violet-900/10" />
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-6">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Начни прямо сейчас
            </p>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Твой персональный тренер уже ждёт тебя
            </h2>
            <p className="max-w-lg text-zinc-400">
              Первый план — бесплатно. Никаких подписок для старта. Просто укажи свои параметры
              и получи тренировку за 22 секунды.
            </p>

            <Button variant="primary" size="lg" icon={<Apple size={18} />}>
              Скачать для iOS
            </Button>

            <p className="text-sm text-zinc-600">Бесплатно · iOS 15+</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
