import { motion } from "framer-motion";

const testimonials = [
  "Pelayanan cepat, hasil website rapi dan responsif.",
  "Komunikasi jelas, revisi cepat ditangani.",
  "Harga masuk akal, kualitas mantap.",
];

export default function Information() {
  return (
    <motion.section
      id="information"
      className="mx-auto w-full max-w-7xl px-6 py-12 md:py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div className="rounded-2xl border border-emerald-700/45 bg-emerald-950/55 p-6 shadow-sm shadow-emerald-950/40">
          <h3 className="text-2xl font-bold text-emerald-50">FAQ</h3>
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-semibold text-emerald-100">Berapa lama proses pembuatan?</p>
              <p className="text-sm text-emerald-100/75">Rata-rata 2-5 hari untuk versi awal siap pakai.</p>
            </div>
            <div>
              <p className="font-semibold text-emerald-100">Apakah bisa revisi?</p>
              <p className="text-sm text-emerald-100/75">Bisa, termasuk garansi perbaikan bug ringan.</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-700/45 bg-emerald-950/55 p-6 shadow-sm shadow-emerald-950/40">
          <h3 className="text-2xl font-bold text-emerald-50">Testimoni</h3>
          <ul className="mt-4 space-y-3 text-sm text-emerald-100/80">
            {testimonials.map((item) => (
              <li key={item} className="rounded-xl border border-emerald-700/35 bg-emerald-900/40 p-3">
                "{item}"
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
