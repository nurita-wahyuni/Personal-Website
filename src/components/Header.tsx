"use client";

import Image from "next/image";

export default function Header() {
  return (
    <header className="flex flex-col items-center text-center py-12 px-4 md:px-8 transition-colors duration-700">
      {/* Foto profil */}
      <div className="relative w-32 h-32 md:w-40 md:h-40 mb-6">
        <Image
          src="/nurita.jpg"
          alt="Foto Nurita Wahyuni"
          fill
          className="rounded-full object-cover shadow-lg ring-4 ring-[#FFD166]/40 dark:ring-[#FFB703]/40 transition-all duration-700"
          priority
        />
      </div>

      {/* Nama dengan gradasi dinamis */}
      <h1
        className="text-4xl md:text-5xl font-extrabold 
          bg-gradient-to-r from-[#1B4332] via-[#FF7A00] to-[#FFB703]
          dark:from-[#FFF8E7] dark:via-[#FFA500] dark:to-[#FFE066]
          bg-clip-text text-transparent 
          transition-all duration-700 ease-in-out"
        style={{
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Nurita Wahyuni
      </h1>

      {/* Deskripsi singkat */}
      <p className="text-base md:text-lg text-gray-800 dark:text-gray-800 font-semibold mb-3 transition-colors duration-700">
        Mahasiswa Teknik Informatika — STITEK Bontang
      </p>

      {/* Tentang diri */}
      <p className="max-w-2xl text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-600 text-justify transition-colors duration-700">
        Saya adalah mahasiswa aktif angkatan 2023 di STITEK Bontang, Program
        Studi Teknik Informatika. Saat ini saya terus belajar dan mengembangkan
        pemahaman di bidang teknologi serta pemrograman dasar, dengan harapan
        dapat memanfaatkannya untuk mendukung karier dan pengembangan diri di
        masa depan.
      </p>
    </header>
  );
}
