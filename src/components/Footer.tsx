export default function Footer() {
  return (
    <footer
      className="text-center py-6 text-sm 
      bg-gradient-to-r from-[#1B4332] via-[#FF7A00] to-[#FFB703]
      dark:from-[#FFF8E7] dark:via-[#FFA500] dark:to-[#FFE066]
      bg-clip-text text-transparent 
      transition-all duration-700 ease-in-out"
      style={{
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      &copy; 2025 Nurita Wahyuni. All rights reserved.
    </footer>
  );
}
