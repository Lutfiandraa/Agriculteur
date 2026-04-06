import { motion } from "framer-motion";

const services = [
  "Landing Page",
  "Web Company/UMKM",
  "Sistem CRUD",
  "Maintenance & Revisi",
];

export default function Catalog() {
  return (
    <motion.section
      id="catalog"
      className="mx-auto w-full max-w-7xl px-6 py-20"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-emerald-50">Layanan</h2>
        <p className="mt-2 text-emerald-100/75">PHP Native, Laravel, dan MySQL untuk kebutuhan bisnis dan tugas.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <article
            key={service}
            className="rounded-2xl border border-emerald-700/45 bg-emerald-950/55 p-5 shadow-sm shadow-emerald-950/40 transition hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-900/50"
          >
            <h3 className="font-semibold text-emerald-100">{service}</h3>
            <p className="mt-2 text-sm text-emerald-100/70">
              Solusi cepat, tampilan modern, dan mudah dikembangkan untuk kebutuhan kamu.
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
