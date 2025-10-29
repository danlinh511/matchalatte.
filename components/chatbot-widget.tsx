"use client"

import { useState } from "react"

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Chatbot Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center text-2xl z-50"
        aria-label="Open chatbot"
      >
        💬
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-96 bg-white rounded-2xl shadow-2xl border-2 border-primary z-50 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
            <h3 className="font-bold text-lg">Hỗ Trợ Chăm Sóc Mèo</h3>
            <button onClick={() => setIsOpen(false)} className="text-xl hover:opacity-80 transition">
              ✕
            </button>
          </div>

          {/* Chat Content */}
          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/29/13/20251029131127-XQ3IQ672.json"
            className="flex-1 w-full border-0"
            title="Chatbot"
          />
        </div>
      )}
    </>
  )
}
