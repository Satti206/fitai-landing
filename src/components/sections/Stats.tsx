import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { stats } from "../../data/stats";

export function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="border-y border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div key={i} className="relative">
              {i < stats.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden h-8 w-px -translate-y-1/2 bg-zinc-800 lg:block" />
              )}
              <AnimatedCounter stat={stat} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
