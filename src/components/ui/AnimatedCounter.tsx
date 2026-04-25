import { useInView } from "react-intersection-observer";
import { useCounter } from "../../hooks/useCounter";
import type { Stat } from "../../types";

interface AnimatedCounterProps {
  stat: Stat;
}

export function AnimatedCounter({ stat }: AnimatedCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const count = useCounter(stat.value, 2000, inView);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span className="text-4xl font-bold text-white md:text-5xl">
        {stat.prefix ?? ""}
        {count}
        {stat.suffix}
      </span>
      <span className="text-center text-sm text-zinc-500">{stat.label}</span>
    </div>
  );
}
