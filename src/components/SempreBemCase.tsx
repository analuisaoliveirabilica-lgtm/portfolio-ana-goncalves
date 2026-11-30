import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { projectPath } from '../data/projects'
import type { Project } from '../data/projects'
import { useReveal } from '../hooks/useReveal'
import './SempreBemCase.css'

const BASE = '/projects/sempre-bem'

type Side = 'AMBOS' | 'FAMÍLIA' | 'CUIDADOR'
// [lado, título, arquivo em public/projects/sempre-bem/telas/]
const screens: [Side, string, string][] = [
  ['AMBOS', 'Escolha de perfil', '01-perfil'],
  ['FAMÍLIA', 'Perfil da pessoa cuidada', '02-pessoa-cuidada'],
  ['FAMÍLIA', 'Solicitação imediata', '03-solicitacao'],
  ['FAMÍLIA', 'Profissionais próximos', '04-profissionais-proximos'],
  ['CUIDADOR', 'Chamado recebido', '05-chamado-cuidador'],
  ['FAMÍLIA', 'Pagamento via Pix', '06-pagamento-pix'],
  ['FAMÍLIA', 'Profissional a caminho', '07-trajeto'],
  ['CUIDADOR', 'Código de início', '08-codigo-inicio'],
  ['CUIDADOR', 'Atendimento em andamento', '09-atendimento-andamento'],
  ['CUIDADOR', 'Diário de bordo', '10-diario-de-bordo'],
  ['CUIDADOR', 'Registro de alimentação', '11-alimentacao'],
  ['CUIDADOR', 'Registro de medicamentos', '12-medicamentos'],
  ['FAMÍLIA', 'Família acompanha', '13-familia-acompanha'],
  ['CUIDADOR', 'Finalização', '14-finalizar'],
  ['FAMÍLIA', 'Avaliação do cuidador', '15-avaliacao'],
]
const POPPINS_HREF = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap'

/** Poppins is only used in this case's identity sample, so load it here only. */
function usePoppins() {
  useEffect(() => {
    if (document.querySelector(`link[href="${POPPINS_HREF}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = POPPINS_HREF
    document.head.appendChild(link)
  }, [])
}
const sideClass: Record<Side, string> = { AMBOS: 'both', FAMÍLIA: 'family', CUIDADOR: 'carer' }

const swatches = [
  ['Roxo principal', '#74366C'],
  ['Verde do logo', '#BCD09A'],
  ['Verde escuro', '#5E7A3A'],
  ['Creme de fundo', '#F8F5ED'],
  ['Texto', '#292627'],
  ['Texto secundário', '#847A80'],
]

function ArrowIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
}

export function SempreBemCase({ nextProject }: { nextProject: Project }) {
  useReveal()
  usePoppins()
  return <main id="conteudo" className="sb-case container" tabIndex={-1}>
    <nav className="sb-crumb" aria-label="Você está em"><Link to="/">Início</Link><span aria-hidden="true">/</span><Link to="/#projetos">Projetos</Link><span aria-hidden="true">/</span><span aria-current="page">Sempre Bem</span></nav>

    <section className="sb-hero">
      <div className="reveal">
        <p className="sb-eb sb-purple">Projeto acadêmico · PUC Minas · 2026</p>
        <h1>Sempre Bem</h1>
        <p className="sb-subtitle">Tecnologia que aproxima o cuidado de quem precisa.</p>
        <p className="sb-lead">Aplicativo mobile que conecta famílias a cuidadores de idosos qualificados, com solicitação imediata por geolocalização e acompanhamento da rotina de cuidados: diário de bordo, alimentação e medicamentos.</p>
        <p className="sb-note">Terceiro projeto acadêmico · PUC Minas · Trabalho em equipe</p>
        <ul className="sb-tags" aria-label="Áreas do projeto"><li>App Mobile</li><li>UX/UI</li><li>React Native</li><li>Geolocalização</li><li>Testes automatizados</li></ul>
        <div className="sb-actions">
          <a className="sb-btn sb-btn-purple" href="https://sempre-bem.vercel.app/" target="_blank" rel="noopener noreferrer">Ver demo <ArrowIcon /><span className="case-sr-only">(abre em nova aba)</span></a>
          <a className="sb-btn sb-btn-ghost" href="#jornada">Ver as telas</a>
        </div>
      </div>
      <div className="sb-art reveal">
        <img className="sb-art-banner" src={`${BASE}/banner-1.jpg`} alt="Ilustração em aquarela de uma cuidadora com uma senhora idosa e a filha, ao lado do app Sempre Bem" />
        <div className="sb-mark"><img src={`${BASE}/logo-sem-fundo.png`} alt="Logo do Sempre Bem" /><span>Mais tranquilidade para sua família.</span></div>
      </div>
    </section>

    <dl className="sb-facts reveal">
      <div><dt>Tipo de projeto</dt><dd>Projeto acadêmico em equipe · Aplicativo mobile</dd></div>
      <div><dt>Ferramentas e tecnologias</dt><dd>React Native, Expo, TypeScript, JSON Server, SQLite, OpenStreetMap, Maestro e Figma</dd></div>
      <div><dt>Período</dt><dd>2º semestre de 2026 · Aplicação Móvel em um Ambiente de Negócio</dd></div>
      <div><dt>Minha atuação</dt><dd>Design de todo o app (UX/UI) · Protótipo das telas de cadastro, perfil e mensagens · CRUD do Chat de Atendimento</dd></div>
    </dl>

    <section className="sb-sec" aria-labelledby="sb-problema">
      <span className="sb-sec-n" aria-hidden="true">01</span>
      <div>
        <h2 id="sb-problema" className="reveal">Quando alguém precisa de cuidado, cada detalhe importa.</h2>
        <p className="sb-lead reveal">A população está envelhecendo e a demanda por cuidados especializados cresce. Mesmo assim, encontrar e acompanhar um cuidador ainda depende de indicações e conversas soltas.</p>
        <div className="sb-grid2">
          <div className="sb-pcard reveal"><strong>Mais demanda por cuidado</strong><p>O envelhecimento da população aumenta a procura por cuidados especializados.</p><cite>IBGE, 2024</cite></div>
          <div className="sb-pcard reveal"><strong>Contratação informal</strong><p>A escolha do cuidador ainda acontece por indicações que ninguém verifica.</p><cite>Camarano, 2014</cite></div>
          <div className="sb-pcard reveal"><strong>Família sem notícias</strong><p>Falta um lugar central para registrar e acompanhar a rotina de cuidados.</p></div>
          <div className="sb-pcard reveal"><strong>Cuidador sem visibilidade</strong><p>Profissionais autônomos têm dificuldade para divulgar o trabalho e conseguir clientes.</p></div>
        </div>
      </div>
    </section>

    <section className="sb-sec" aria-labelledby="sb-solucao">
      <span className="sb-sec-n" aria-hidden="true">02</span>
      <div>
        <h2 id="sb-solucao" className="reveal">Um aplicativo. Dois lados do cuidado.</h2>
        <p className="sb-lead reveal">O Sempre Bem organiza o caminho inteiro: da solicitação ao registro de cada momento do atendimento, para quem cuida e para quem acompanha.</p>
        <div className="sb-grid2">
          <div className="sb-side sb-side-family reveal"><span className="sb-who">FAMÍLIA</span><ul><li>Cadastra a pessoa cuidada: saúde, medicamentos e restrições</li><li>Solicita atendimento imediato e encontra profissionais próximos</li><li>Contrata, acompanha o trajeto e conversa pelo chat</li><li>Acompanha os registros e avalia o cuidador</li></ul></div>
          <div className="sb-side sb-side-carer reveal"><span className="sb-who">CUIDADOR</span><ul><li>Recebe chamados próximos e vê a ficha antes de aceitar</li><li>Inicia o atendimento com código de verificação</li><li>Registra diário de bordo, alimentação e medicamentos</li><li>Finaliza o atendimento</li></ul></div>
        </div>
      </div>
    </section>

    <section className="sb-sec" aria-labelledby="sb-participacao">
      <span className="sb-sec-n" aria-hidden="true">03</span>
      <div>
        <h2 id="sb-participacao" className="reveal">Minha participação</h2>
        <p className="sb-lead reveal">O Sempre Bem foi construído em equipe. Fiquei à frente do design do aplicativo e também participei do desenvolvimento.</p>
        <div className="sb-grid2">
          <div className="sb-side sb-side-family reveal">
            <span className="sb-who">DESIGN</span>
            <h3>Todo o design do app</h3>
            <p>Fui responsável pelo design de UX/UI do Sempre Bem: a experiência, a interface e a consistência visual entre os dois lados do app, família e cuidador.</p>
            <p className="sb-small">Desenhei e prototipei as telas de:</p>
            <div className="sb-chips"><span>Cadastro</span><span>Perfil</span><span>Mensagens</span></div>
          </div>
          <div className="sb-side sb-side-carer reveal">
            <span className="sb-who">DESENVOLVIMENTO</span>
            <h3>Chat de Atendimento</h3>
            <p>Desenvolvi o CRUD do chat, que permite a conversa entre o cuidador e a família. O maior desafio foi a comunicação em tempo real: garantir que cada mensagem fosse enviada e recebida corretamente, dos dois lados.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="sb-sec" id="jornada" aria-labelledby="sb-jornada">
      <span className="sb-sec-n" aria-hidden="true">04</span>
      <div>
        <h2 id="sb-jornada" className="reveal">A jornada, tela a tela.</h2>
        <p className="sb-lead reveal">Quinze momentos do app, na ordem em que acontecem: da escolha de perfil até a avaliação do cuidador. Prints reais da aplicação.</p>
        <div className="sb-screens">
          {screens.map(([side, title, file], index) => {
            const n = String(index + 1).padStart(2, '0')
            return <figure className="sb-scr" key={n}>
              <div className="sb-phone"><img src={`${BASE}/telas/${file}.jpg`} alt={`Tela do Sempre Bem: ${title}`} loading="lazy" /></div>
              <figcaption><span className={`sb-who sb-who-${sideClass[side]}`}>{side}</span><span className="sb-sn">{n}</span><strong>{title}</strong></figcaption>
            </figure>
          })}
        </div>
      </div>
    </section>

    <section className="sb-sec" aria-labelledby="sb-tecnologia">
      <span className="sb-sec-n" aria-hidden="true">05</span>
      <div>
        <h2 id="sb-tecnologia" className="reveal">Tecnologia e qualidade.</h2>
        <p className="sb-lead reveal">Arquitetura em camadas, organizada por features (view, viewmodel, service), com testes automatizados cobrindo os dois lados do app.</p>
        <div className="sb-stats">
          <div className="sb-stat reveal"><b>20</b><span>fluxos testados com Maestro</span></div>
          <div className="sb-stat reveal"><b>6 + 14</b><span>fluxos do cliente e do cuidador</span></div>
          <div className="sb-stat reveal"><b>15</b><span>funcionalidades na jornada demonstrada</span></div>
        </div>
        <div className="sb-chips sb-chips-tech reveal"><span>React Native</span><span>Expo · Expo Router</span><span>TypeScript</span><span>JSON Server</span><span>SQLite · Expo SQLite</span><span>OpenStreetMap · Nominatim</span><span>Maestro</span><span>Figma</span><span>GitHub</span><span>Vercel</span></div>
      </div>
    </section>

    <section className="sb-sec" aria-labelledby="sb-identidade">
      <span className="sb-sec-n" aria-hidden="true">06</span>
      <div>
        <h2 id="sb-identidade" className="reveal">Identidade visual</h2>
        <p className="sb-lead reveal">Humana, acolhedora e confiável. O logo escreve "Sempre bem" à mão formando um coração, e as ilustrações em aquarela trazem cenas reais de cuidado, com folhagens e formas orgânicas.</p>
        <div className="sb-swatches reveal">{swatches.map(([name, hex]) => <div className="sb-sw" key={hex}><span style={{ background: hex }} /><strong>{name}</strong><code>{hex}</code></div>)}</div>
        <div className="sb-type reveal">
          <img src={`${BASE}/logo-sem-fundo.png`} alt="Logo Sempre Bem" />
          <div><p className="sb-eb">Tipografia</p><p className="sb-type-name">Poppins</p><p className="sb-type-weights">Regular · Medium · SemiBold · Bold</p></div>
        </div>
        <div className="sb-banners reveal">
          <img src={`${BASE}/banner-2.jpg`} alt="Banner do Sempre Bem: Rotina com mais autonomia" loading="lazy" />
          <img src={`${BASE}/banner-3.jpg`} alt="Banner do Sempre Bem: Cuidado que aproxima" loading="lazy" />
        </div>
      </div>
    </section>

    <section className="sb-purpose reveal" aria-label="Propósito">
      <div>
        <p className="sb-eb">Propósito</p>
        <p className="sb-purpose-text">Não é só sobre telas. É sobre tornar o cuidado mais organizado, acessível e conectado.</p>
      </div>
      <div className="sb-ods">
        <span><b>ODS 3</b>Saúde e Bem-Estar</span>
        <span><b>ODS 10</b>Redução das Desigualdades</span>
      </div>
    </section>

    <nav className="case-pagination sb-pagination" aria-label="Navegação entre projetos">
      <Link className="text-link" to="/#projetos">← Voltar aos projetos</Link>
      <Link className="case-next" to={projectPath(nextProject.slug)}><span className="eyebrow">PRÓXIMO PROJETO</span><span>{nextProject.name} <span aria-hidden="true">→</span></span></Link>
    </nav>
  </main>
}
