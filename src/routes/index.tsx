import { createFileRoute } from '@tanstack/react-router'

const messages = [
  {
    from: 'bot',
    text: 'Oi 😊 Tudo bem? Trabalhamos com restauração de fotos antigas e criação de vídeos comerciais profissionais.'
  },
  {
    from: 'user',
    text: 'Quero restaurar uma foto antiga.'
  },
  {
    from: 'bot',
    text: 'Perfeito ✨ Pode me enviar a foto? Nós melhoramos qualidade, cores e removemos danos mantendo a originalidade.'
  },
  {
    from: 'user',
    text: 'Também preciso de propaganda para minha empresa.'
  },
  {
    from: 'bot',
    text: 'Excelente 🚀 Criamos vídeos comerciais modernos para Instagram, anúncios, reels e campanhas profissionais.'
  },
  {
    from: 'bot',
    text: 'Quer que eu te envie alguns exemplos e valores agora?'
  }
]

function InstagramSalesBot() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-800 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-zinc-200">
        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white p-5">
          <h1 className="text-2xl font-bold">Studio Criativo</h1>
          <p className="text-sm opacity-90">Restauração de Fotos & Vídeos Comerciais</p>
        </div>

        <div className="h-[500px] overflow-y-auto p-4 space-y-4 bg-zinc-50">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.from === 'bot' ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-sm ${
                  msg.from === 'bot'
                    ? 'bg-white text-zinc-800 border border-zinc-200'
                    : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-zinc-200 bg-white flex gap-2">
          <input
            type="text"
            placeholder="Digite sua mensagem..."
            className="flex-1 border border-zinc-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-5 py-3 rounded-xl font-semibold hover:scale-105 transition-transform">
            Enviar
          </button>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: InstagramSalesBot,
})
