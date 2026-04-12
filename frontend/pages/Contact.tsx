import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiSend } from "react-icons/fi";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="mx-auto w-full max-w-7xl px-6 py-12 md:py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="rounded-3xl border border-emerald-600/40 bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-700 p-6 text-white shadow-lg shadow-emerald-950/50 md:p-12">
        <h3 className="text-2xl font-bold md:text-3xl">Siap Diskusi Proyek?</h3>
        <p className="mt-2 max-w-2xl text-sm text-emerald-50/90">
          Klik tombol di bawah untuk konsultasi cepat via WhatsApp. Kami bantu dari konsep sampai deploy.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-slate-800/80 text-slate-100 transition hover:bg-slate-700"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="https://wa.me/620000000000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-slate-800/80 text-slate-100 transition hover:bg-slate-700"
          >
            <FaWhatsapp size={20} />
          </a>
          <a
            href="#home"
            aria-label="Kirim pesan"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-slate-800/80 text-slate-100 transition hover:bg-slate-700"
          >
            <FiSend size={20} />
          </a>
        </div>
      </div>
    </motion.section>
  );
}
