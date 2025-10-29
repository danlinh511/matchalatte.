export default function Nutrition() {
  const foods = [
    {
      category: "✅ Thực Phẩm Tốt",
      items: ["Thịt gà luộc", "Cá hồi", "Trứng luộc", "Cơm trắng", "Cà rốt luộc"],
    },
    {
      category: "❌ Thực Phẩm Cấm",
      items: ["Hành, tỏi", "Sô cô la", "Cà phê", "Nho, nho khô", "Xà phòng"],
    },
  ]

  return (
    <section id="nutrition" className="py-16 md:py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">Dinh Dưỡng & Chế Độ Ăn</h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Hướng dẫn chi tiết về chế độ ăn uống lành mạnh cho mèo
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {foods.map((food, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-6">{food.category}</h3>
              <ul className="space-y-3">
                {food.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <span className="text-lg">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl p-8 border border-primary/20">
          <h3 className="text-2xl font-bold text-primary mb-4">💡 Lời Khuyên Dinh Dưỡng</h3>
          <ul className="space-y-3 text-foreground/80">
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Cho mèo ăn 2-3 lần mỗi ngày, mỗi lần 50-100g thức ăn</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Luôn cung cấp nước sạch, tươi mỗi ngày</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Sử dụng thức ăn chuyên biệt cho mèo (cat food) chất lượng cao</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Tránh cho mèo ăn quá nhiều để phòng chống béo phì</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
