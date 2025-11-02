import Image from "next/image";

const projects = [
  {
    title: "Website Pemesanan Tiket Museum",
    description:
      "Website pemesanan tiket museum adalah aplikasi berbasis web yang digunakan untuk memesan tiket kunjungan museum secara online. Pengguna dapat memilih destinasi, menentukan jumlah tiket, lalu menerima konfirmasi pemesanan tanpa harus datang langsung ke loket.",
    tags: ["PHP", "MySQL", "HTML/CSS/Bootstrap"],
    image: "/tiket.jpg",
  },
  {
    title: "Aplikasi Rental Kendaraan",
    description:
      "Aplikasi rental kendaraan adalah aplikasi berbasis web yang digunakan untuk melakukan penyewaan kendaraan secara online. Melalui aplikasi ini, pengguna dapat memilih jenis kendaraan yang tersedia, menentukan lama sewa, dan melakukan pemesanan tanpa harus datang langsung ke tempat rental.",
    tags: ["PHP Native", "MySQL", "Bootstrap"],
    image: "/rentalku.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-12 text-center px-6 md:px-12">
      <h3 className="section-title mb-10">PROJECTS</h3>

      {/* Grid dua kolom di desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`
              project-card w-full max-w-md flex flex-col items-center 
              rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden p-5
              bg-[#fffbea] text-black
              dark:bg-[#1b4332] dark:text-white
            `}
          >
            {/* Gambar di atas */}
            <Image
              alt={project.title}
              src={project.image}
              className="object-contain w-full h-full rounded-xl"
              width={500}
              height={300}
            />

            {/* Konten di bawah */}
            <div className="mt-4 text-center">
              <h4 className="font-semibold text-lg mb-2">{project.title}</h4>
              <p className="text-sm leading-relaxed">{project.description}</p>

              {/* Tag */}
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`
                      tag-item px-2 py-1 rounded-md text-xs
                      bg-[#eadca6] text-black
                      dark:bg-[#2d6a4f] dark:text-white
                    `}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
