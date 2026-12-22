import { contato, menu } from '../data/site'
import { waLink } from '../lib/wa'
import { Icon } from './Icon'

export function Footer() {
  return (
    <footer className="border-t border-line px-5 pb-28 pt-12 md:pb-14">
      <div className="container-x grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img src="/img/ebm-assinatura-440.webp" width={220} height={68} alt="EBM Marketing" loading="lazy" className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-cinza">Marketing pra quem quer ser visto. {contato.atendimento}</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="rotulo mb-4">Navegue</h2>
          <ul className="grid grid-cols-2 gap-y-2.5 text-texto">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="hover:text-roxo-claro">
                  {m.label}
                </a>
              </li>
            ))}
            <li><a href="#pacotes" className="hover:text-roxo-claro">Pacotes</a></li>
            <li><a href="#portfolio" className="hover:text-roxo-claro">Portfólio</a></li>
            <li><a href="#app" className="hover:text-roxo-claro">App de finanças</a></li>
            <li><a href="/connect/" className="hover:text-roxo-claro">EBM Connect</a></li>
            <li><a href="/guia/" className="hover:text-roxo-claro">Monte sua arte</a></li>
            <li><a href="#faq" className="hover:text-roxo-claro">Dúvidas</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="rotulo mb-4">Contato</h2>
          <ul className="space-y-3 text-texto">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-roxo-claro">
                <Icon name="chat" className="size-5 text-roxo-claro" /> WhatsApp {contato.whatsappVisivel}
              </a>
            </li>
            <li>
              <a href={contato.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-roxo-claro">
                <Icon name="insta" className="size-5 text-roxo-claro" /> Instagram {contato.instagram}
              </a>
            </li>
            <li>
              <a href={`mailto:${contato.email}`} className="inline-flex items-center gap-3 break-all hover:text-roxo-claro">
                <Icon name="mail" className="size-5 shrink-0 text-roxo-claro" /> {contato.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <Icon name="pin" className="size-5 text-roxo-claro" /> {contato.cidade}
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-cinza md:flex-row md:justify-between">
        <p>© 2026 EBM Marketing</p>
        <a href="/privacidade/" className="hover:text-white">Privacidade</a>
        <p>Feito com ✦ em São João da Boa Vista</p>
      </div>
    </footer>
  )
}
