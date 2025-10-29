export default function Behavior() {
  const behaviors = [
    {
      title: "Hiểu Hành Vi Mèo",
      tips: [
        "Mèo cần không gian riêng để cảm thấy an toàn",
        "Chơi đùa với mèo 15-30 phút mỗi ngày",
        "Cung cấp đồ chơi đa dạng để kích thích trí tuệ",
        "Tôn trọng khi mèo muốn yên tĩnh",
      ],
    },
    {
      title: "Huấn Luyện Mèo",
      tips: [
        "Dạy mèo sử dụng khay vệ sinh từ sớm",
        "Sử dụng phần thưởng để khuyến khích hành vi tốt",
        "Không bao giờ phạt mèo bằng bạo lực",
        "Kiên nhẫn và nhất quán trong huấn luyện",
      ],
    },
  ]

  return (
    <section id="behavior" className="py-16 md:py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">Hành Vi & Huấn Luyện</h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Hiểu rõ hành vi mèo và cách huấn luyện hiệu quả
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {behaviors.map((section, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-6">{section.title}</h3>
              <ul className="space-y-4">
                {section.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-primary font-bold text-lg">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
