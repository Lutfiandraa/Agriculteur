import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type StatCardProps = {
  label: string;
  endValue: number;
  suffix?: string;
  decimals?: number;
};

function StatCard({ label, endValue, suffix = "", decimals = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { amount: 0.7 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const durationMs = 1200;
    const frameMs = 16;
    const totalSteps = Math.max(1, Math.floor(durationMs / frameMs));
    let currentStep = 0;

    const timer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(currentStep / totalSteps, 1);
      setDisplayValue(endValue * progress);

      if (progress >= 1) {
        window.clearInterval(timer);
      }
    }, frameMs);

    return () => window.clearInterval(timer);
  }, [endValue, isInView]);

  return (
    <div ref={ref} className="rounded-xl border border-emerald-800/35 bg-emerald-900/35 p-4 text-center">
      <p className="text-2xl font-extrabold text-emerald-200">
        {displayValue.toFixed(decimals)}
        {suffix}
      </p>
      <p className="text-xs text-emerald-100/70">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <motion.section
      id="home"
      className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-12 md:grid-cols-2 md:items-center md:py-24"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-emerald-50 sm:text-4xl md:text-5xl">
          Menghubungkan Anda dengan Ternak Berkualitas
        </h1>
        <p className="mt-4 max-w-xl text-base text-slate-300/90">
          Siap melayani pembelian kecil hingga skala besar dengan proses yang praktis dan aman.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-700"
          >
            WhatsApp
          </a>
          <a
            href="#catalog"
            className="rounded-full border border-slate-400/60 bg-slate-200/10 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-100/20"
          >
            Lihat Catalog
          </a>
        </div>
      </div>
      <div className="rounded-2xl border border-emerald-800/45 bg-emerald-950/40 p-6 shadow-sm shadow-black/40">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="Rating" endValue={4.8} decimals={1} />
          <StatCard label="Client" endValue={26} suffix="+" />
          <StatCard label="Project" endValue={7} suffix="+" />
        </div>
      </div>
    </motion.section>
  );
}
