export default function BasicCare() {
  const tips = [
    {
      icon: "🛁",
      title: "Tắm Rửa",
      description: "Mèo thường tự vệ sinh, nhưng bạn nên tắm cho mèo 1-2 lần mỗi tháng bằng nước ấm.",
    },
    {
      icon: "💅",
      title: "Cắt Móng",
      description: "Cắt móng mèo mỗi 2-3 tuần để tránh móng quá dài gây khó chịu.",
    },
    {
      icon: "🪥",
      title: "Vệ Sinh Răng",
      description: "Đánh răng cho mèo 3-4 lần mỗi tuần để duy trì sức khỏe răng miệng.",
    },
    {
      icon: "👂",
      title: "Vệ Sinh Tai",
      description: "Kiểm tra và làm sạch tai mèo hàng tuần để phòng ngừa nhiễm trùng.",
    },
    {
      icon: "🧹",
      title: "Chải Lông",
      description: "Chải lông mèo 3-4 lần mỗi tuần để giảm rụng lông và tạo bond.",
    },
    {
      icon: "🏠",
      title: "Vệ Sinh Nhà",
      description: "Giữ nhà sạch sẽ, thay đệm mèo thường xuyên và vệ sinh khay vệ sinh.",
    },
  ]

  return (
    <section id="care" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">Chăm Sóc Cơ Bản</h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Những bước chăm sóc hàng ngày để giữ mèo của bạn sạch sẽ và khỏe mạnh
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 border border-secondary hover:shadow-lg transition">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-2">{tip.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
