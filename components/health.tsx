export default function Health() {
  const checkups = [
    {
      icon: "💉",
      title: "Tiêm Chủng",
      description: "Tiêm chủng đầy đủ khi mèo 8-16 tuần tuổi, sau đó tiêm nhắc lại hàng năm.",
    },
    {
      icon: "🏥",
      title: "Khám Sức Khỏe",
      description: "Khám sức khỏe định kỳ 1-2 lần mỗi năm để phát hiện sớm bệnh tật.",
    },
    {
      icon: "🪱",
      title: "Phòng Chống Ký Sinh",
      description: "Sử dụng thuốc phòng chống ký sinh trùng theo hướng dẫn của bác sĩ.",
    },
    {
      icon: "🔬",
      title: "Xét Nghiệm",
      description: "Thực hiện xét nghiệm máu định kỳ để kiểm tra sức khỏe tổng quát.",
    },
  ]

  return (
    <section id="health" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">Sức Khỏe & Phòng Chống Bệnh</h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Những biện pháp quan trọng để giữ mèo luôn khỏe mạnh
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {checkups.map((check, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 border border-secondary hover:shadow-lg transition">
              <div className="text-4xl mb-4">{check.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-2">{check.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{check.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-accent/10 rounded-xl p-8 border-2 border-accent">
          <h3 className="text-2xl font-bold text-primary mb-4">⚠️ Dấu Hiệu Cảnh Báo</h3>
          <p className="text-foreground/80 mb-4">Liên hệ bác sĩ thú y ngay nếu mèo có các triệu chứng sau:</p>
          <ul className="grid md:grid-cols-2 gap-3 text-foreground/80">
            <li className="flex gap-2">• Ăn uống bất thường</li>
            <li className="flex gap-2">• Nôn hoặc tiêu chảy</li>
            <li className="flex gap-2">• Hành vi thay đổi đột ngột</li>
            <li className="flex gap-2">• Khó thở hoặc ho</li>
            <li className="flex gap-2">• Chảy máu hoặc chảy máu</li>
            <li className="flex gap-2">• Không vệ sinh được</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
