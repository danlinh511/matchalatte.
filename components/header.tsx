"use client"

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-secondary shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-3xl">🐱</div>
          <h1 className="text-2xl font-bold text-primary">Mèo Yêu</h1>
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="#care" className="text-foreground hover:text-primary transition">
            Chăm Sóc
          </a>
          <a href="#nutrition" className="text-foreground hover:text-primary transition">
            Dinh Dưỡng
          </a>
          <a href="#health" className="text-foreground hover:text-primary transition">
            Sức Khỏe
          </a>
          <a href="#behavior" className="text-foreground hover:text-primary transition">
            Hành Vi
          </a>
        </nav>
      </div>
    </header>
  )
}
