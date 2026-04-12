import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const products = [
  {
    title: "Sapi Bali Super",
    desc: "Kualitas daging premium dengan tekstur padat dan rendah lemak.",
    img: "/sapibali.jpg",
  },
  {
    title: "Sapi Bali Pilihan",
    desc: "Pilihan terbaik untuk kebutuhan harian dengan harga kompetitif.",
    img: "/sapibali2.jpg",
  },
  {
    title: "Sapi Bali Unggul",
    desc: "Bibit unggul hasil seleksi ketat untuk produktivitas maksimal.",
    img: "/sapibali3.jpg",
  },
  {
    title: "Sapi Super Cow",
    desc: "Ukuran jumbo dengan bobot maksimal untuk kebutuhan khusus.",
    img: "/supercow.jpg",
  },
];

export default function Catalog() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <motion.section
      id="catalog"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="z-10 mb-12 text-center">
        <h2 className="text-4xl font-extrabold text-emerald-50 lg:text-5xl">Katalog Ternak</h2>
        <p className="mt-3 text-lg text-emerald-100/75">Cek stok Sapi Bali kami secara real-time.</p>
      </div>

      <div className="relative flex w-full max-w-6xl items-center justify-center px-6">
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-sm transition hover:bg-white/15 md:left-8 md:h-14 md:w-14"
          aria-label="Previous Slide"
        >
          <FiChevronLeft size={28} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-sm transition hover:bg-white/15 md:right-8 md:h-14 md:w-14"
          aria-label="Next Slide"
        >
          <FiChevronRight size={28} />
        </button>

        {/* Slider Container */}
        <div className="relative h-auto min-h-[400px] w-full lg:h-[450px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="relative flex flex-col w-full gap-8 lg:absolute lg:inset-0 lg:grid lg:grid-cols-2 lg:items-center"
            >
              {/* Image Side */}
              <div className="relative h-64 sm:h-80 w-full lg:h-full overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/60">
                <img
                  src={products[index].img}
                  alt={products[index].title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-8 uppercase tracking-[0.3em] text-emerald-400 text-xs font-bold">
                  Premium Selection
                </div>
              </div>

              {/* Text Side */}
              <div className="flex flex-col justify-center space-y-6 px-4 lg:px-0">
                <motion.h3
                  className="text-3xl font-black text-white lg:text-4xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {products[index].title}
                </motion.h3>
                <motion.p
                  className="text-base leading-relaxed text-slate-300 lg:text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {products[index].desc}
                </motion.p>
                
                <motion.div
                  className="flex items-center gap-4 py-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase text-emerald-400">Status</p>
                    <p className="text-xl font-bold text-white">Ready Stock</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <p className="text-xs font-semibold uppercase text-emerald-400">Lokasi</p>
                    <p className="text-xl font-bold text-white">Cileungsi, Jawa Barat</p>
                  </div>
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-fit rounded-full bg-emerald-600 px-8 py-3 text-base font-bold text-white shadow-xl shadow-emerald-950/40 transition hover:bg-emerald-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Hubungi Sekarang
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="mt-12 flex gap-3">
        {products.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === index ? "w-10 bg-emerald-500" : "w-2.5 bg-emerald-900 hover:bg-emerald-700"
            }`}
          />
        ))}
      </div>
    </motion.section>
  );
}
