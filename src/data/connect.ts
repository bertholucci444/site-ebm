/* EBM Connect: sistema de comunicação interna pra empresas (sem preço por enquanto). */
import type { IconName } from '../components/Icon'

export const connect = {
  rotulo: 'SISTEMA PRA EMPRESAS',
  nome: 'EBM Connect',
  titulo: 'SUA EQUIPE **NA MESMA CONVERSA**',
  sub: 'Chat, tarefas, avisos do RH e agenda de salas num lugar só, com a marca da sua empresa. Abre no computador e no celular.',
  botao: 'Pedir uma demonstração',
  mensagem: 'Oi, Eduardo! Vi o EBM Connect no site e quero uma demonstração pra minha empresa.',
  roteiro:
    'O vídeo explica que o EBM Connect é um sistema só da sua empresa, no computador e no celular. Depois mostra: conversa em grupo com figurinhas, a arte de aniversário pronta, a lista de tarefas e o quadro por etapas, a reserva de sala, o comunicado do RH com confirmação de leitura, o organograma, a edição da página Sobre e o tema escuro. Pessoas e dados são fictícios.',
  /** os 4 que aparecem na página principal */
  resumo: [
    { icon: 'chat', titulo: 'Conversa fora do WhatsApp', texto: 'O trabalho separado da vida pessoal, com grupos por setor.' },
    { icon: 'check', titulo: 'Tarefa com dono e prazo', texto: 'Em lista ou em quadro. Todo mundo vê onde está parado.' },
    { icon: 'flyer', titulo: 'Aviso com confirmação', texto: 'O RH sabe quem leu o comunicado e quem ainda falta.' },
    { icon: 'palette', titulo: 'Com a cara da empresa', texto: 'Sua logo, suas cores e a sua história, editada por você.' },
  ] as { icon: IconName; titulo: string; texto: string }[],
  /** lista completa, na página /connect/ */
  recursos: [
    { icon: 'chat', titulo: 'Chat', texto: 'Conversas e grupos, áudio, foto e arquivo. Dá pra ver quem leu e a que horas.' },
    { icon: 'heart', titulo: 'Figurinhas próprias', texto: 'O Sapo e o Cavalo já vêm no pacote. Sua equipe também cria as dela.' },
    { icon: 'post', titulo: 'Feed', texto: 'Novidades e conquistas da equipe, com curtida e comentário.' },
    { icon: 'gift', titulo: 'Aniversário e tempo de casa', texto: 'O sistema lembra a data e a arte sai pronta em segundos.' },
    { icon: 'check', titulo: 'Tarefas', texto: 'Responsável, prazo e prioridade. Escreveu, apertou Enter, tá na lista.' },
    { icon: 'flow', titulo: 'Quadro por etapas', texto: 'Monte o caminho do seu processo, do pedido à entrega.' },
    { icon: 'site', titulo: 'Salas de reunião', texto: 'Mostra só o que está livre e avisa os convidados.' },
    { icon: 'flyer', titulo: 'Mural do RH', texto: 'Comunicado com “li e estou ciente”, enquete e calendário de feriados.' },
    { icon: 'shield', titulo: 'Canal anônimo', texto: 'Sugestão ou denúncia pro RH sem mostrar quem escreveu.' },
    { icon: 'profile', titulo: 'Equipe e organograma', texto: 'Quem é quem, de que setor e a quem responde.' },
    { icon: 'pen', titulo: 'Página Sobre', texto: 'Missão, valores e história da empresa. O RH edita na hora.' },
    { icon: 'briefcase', titulo: 'Cadastro de funcionários', texto: 'O RH cadastra, o acesso nasce pronto e a planilha sai em um clique.' },
  ] as { icon: IconName; titulo: string; texto: string }[],
  passos: [
    { titulo: 'Você vê funcionando', texto: 'Chama no WhatsApp e eu mostro o sistema com exemplos do seu ramo.' },
    { titulo: 'Eu deixo com a sua cara', texto: 'Logo, cores, setores e os nomes da sua equipe.' },
    { titulo: 'A equipe testa', texto: 'Um grupo começa a usar e a gente ajusta o que precisar.' },
    { titulo: 'Entra todo mundo', texto: 'É só abrir o link e fazer o primeiro acesso.' },
  ],
  figurinhas: [['01', 'Bom dia!'], ['08', 'Bora!'], ['04', 'Engoli esse sapo'], ['10', 'Feito!'], ['07', 'Amei!'], ['12', 'Valeu!'], ['02', 'Beleza!'], ['05', 'Parabéns!']],
}
