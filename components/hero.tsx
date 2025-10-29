export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-secondary to-background py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="text-6xl md:text-7xl mb-6">🐾</div>
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">
          Hướng Dẫn Chăm Sóc Mèo Cho Người Mới
        </h2>
        <p className="text-lg text-foreground/80 max-w-2xl mx-auto text-balance leading-relaxed">
          Tất cả những gì bạn cần biết để chăm sóc một chú mèo khỏe mạnh, hạnh phúc. Từ những kiến thức cơ bản đến các
          mẹo chuyên sâu.
        </p>
        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            Bắt Đầu Học
          </button>
          <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition">
            Liên Hệ Tư Vấn
          </button>
        </div>
      </div>
    </section>
  )
}
