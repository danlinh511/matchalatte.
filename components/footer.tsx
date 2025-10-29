export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-bold mb-4">Về Chúng Tôi</h4>
            <p className="opacity-90">Cung cấp thông tin chăm sóc mèo toàn diện cho người mới bắt đầu.</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2 opacity-90">
              <li>
                <a href="#care" className="hover:underline">
                  Chăm Sóc Cơ Bản
                </a>
              </li>
              <li>
                <a href="#nutrition" className="hover:underline">
                  Dinh Dưỡng
                </a>
              </li>
              <li>
                <a href="#health" className="hover:underline">
                  Sức Khỏe
                </a>
              </li>
              <li>
                <a href="#behavior" className="hover:underline">
                  Hành Vi
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Liên Hệ</h4>
            <p className="opacity-90">Email: info@meoyeu.com</p>
            <p className="opacity-90">Điện thoại: 1900-xxxx</p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-90">
          <p>&copy; 2025 Mèo Yêu. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
