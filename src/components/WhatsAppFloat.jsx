import { MessageCircle } from 'lucide-react'
import { WHATSAPP } from '../data/site'

export default function WhatsAppFloat({ message = 'Hola Begroup, quiero más información.' }) {
  return (
    <a
      href={WHATSAPP.link(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Begroup por WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  )
}
