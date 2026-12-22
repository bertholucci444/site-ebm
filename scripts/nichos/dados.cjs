/* Marcas FICTÍCIAS de "Como ficaria a sua loja", no estilo EBM. cor = a única cor de destaque do nicho.
   Tipos de arte:
   foto   [textura, semente, título, apoio, posição]   claro [título]   cor [título, apoio]
   arvore [pergunta, [[caminho, resultado, bom?], ...]]   lista [título, [[item, detalhe] x3]]
   papo   [título, [[quem, fala], ...]]   anel [grande, título, apoio]   fita [linhas em tarjas, título] sobre textura
   *asteriscos* = cor de destaque */
module.exports = [
  { id: 'hamburgueria', marca: 'Brasa 42', user: 'brasa42.burger', sigla: 'B42', cor: '#ff5a1f', artes: [
    ['foto', 'brasa', 1, 'Seu jantar tá *pegando fogo.*', 'Smash na brasa, das 18h às 23h.'], ['claro', 'Dieta começa *segunda.*'], ['arvore', 'Hoje à noite', [['Cozinhar', 'Louça', 0], ['Pedir', 'Burger', 1]]],
    ['papo', 'Pergunta *difícil:*', [[0, 'tá aberto?'], [1, 'tá. e a chapa tá quente.'], [0, 'manda dois 🔥']]], ['fita', 'fumaca', 4, ['o cheiro', 'chega antes', 'do pedido'], 'Aguenta *mais um pouco.*'], ['lista', '3 jeitos de *pedir.*', [['Smash simples', 'Um disco, muito queijo.'], ['Smash duplo', 'Pra quem não almoçou.'], ['Combo da casa', 'Burger, batata e bebida.']]],
    ['cor', 'Fome não *espera.*', 'Entrega e retirada'], ['anel', '18H', 'A chapa *acende.*', 'Toda noite, menos segunda.'], ['foto', 'brasa', 7, 'Pede no *zap.*', 'Link na bio.', 'fim']] },
  { id: 'pizzaria', marca: 'Forno da Vila', user: 'fornodavila.pizza', sigla: 'FV', cor: '#ff3b2f', artes: [
    ['claro', 'A última fatia é de quem *pagou.*'], ['foto', 'fumaca', 2, '48 horas de massa. *8 minutos* de forno.', ''], ['cor', 'Meia a meia. *Briga inteira.*', 'Calma, dá pra pedir duas.'],
    ['anel', '8', 'Pedaços. *Ninguém divide.*', 'Pizza grande, de terça a domingo.'], ['papo', 'Conversa de *sexta:*', [[0, 'qual sabor?'], [1, 'sim.'], [0, 'justo.']]], ['fita', 'brasa', 12, ['o forno', 'não esfria', 'desde as 18h'], 'Nem a *sua fome.*'],
    ['arvore', 'Sexta à noite', [['Inventar janta', 'Briga', 0], ['Pizza', 'Paz', 1]]], ['lista', 'As mais *pedidas.*', [['Calabresa', 'A de sempre, sem erro.'], ['Marguerita', 'Pra quem finge que é leve.'], ['Quatro queijos', 'Pra quem não finge.']]], ['foto', 'fumaca', 9, 'Escolhe a *sua.*', 'Link na bio.', 'fim']] },
  { id: 'salao', marca: 'Studio Lis', user: 'studiolis.beleza', sigla: 'LIS', cor: '#ff4f93', artes: [
    ['foto', 'fios', 1.5, 'Seu cabelo fala *antes de você.*', ''], ['cor', 'Não é vaidade. *É cuidado.*', 'Cabelo, unhas e noivas'], ['papo', 'Toda *segunda:*', [[0, 'amiga, corto a franja?'], [1, 'vem aqui antes.'], [1, 'solta essa tesoura.']]],
    ['claro', 'Tesoura de cozinha é pra *cozinha.*'], ['fita', 'fios', 6, ['cor bonita', 'é fácil', 'difícil é'], 'Durar *o mês todo.*'], ['anel', '1H', 'Só *pra você.*', 'Sem celular, sem pressa.'],
    ['lista', '3 coisas que *acabam* com a cor.', [['Água quente', 'Abre o fio e leva a cor.'], ['Sol sem proteção', 'Desbota mais rápido.'], ['Shampoo errado', 'A gente indica o certo.']]], ['arvore', 'Franja em casa', [['Você corta', 'Boné', 0], ['A gente corta', 'Elogio', 1]]], ['foto', 'fios', 11, 'Marca seu *horário.*', 'Link na bio.', 'fim']] },
  { id: 'roupas', marca: 'Ateliê Norte', user: 'atelienorte', sigla: 'AN', cor: '#e4ff4a', escura: true, artes: [
    ['claro', 'Guarda-roupa cheio e *nada pra vestir.*'], ['foto', 'tecido', 1, 'Tecido bom *não grita.*', 'Você sente.'], ['lista', '1 camisa, *3 looks.*', [['Aberta', 'Por cima da regata.'], ['Por dentro', 'Com calça de cintura alta.'], ['Amarrada', 'Com saia, no fim de semana.']]],
    ['fita', 'tecido', 5, ['a peça certa', 'some', 'no corpo'], 'E aparece *na foto.*'], ['anel', 'P-GG', 'Todo corpo *veste bem.*', 'Prova na loja ou em casa.'], ['cor', 'Básico *não é* sem graça.', 'Chegou reposição'],
    ['papo', 'Sinal de *compra boa:*', [[0, 'onde você comprou?'], [1, 'segredo.'], [0, 'fala logo!']]], ['arvore', 'Compra', [['Por impulso', 'Fundo do armário', 0], ['Que combina', 'Usa toda semana', 1]]], ['foto', 'tecido', 9, 'Vê o que *chegou.*', 'Link na bio.', 'fim']] },
  { id: 'confeitaria', marca: 'Doce Nina', user: 'docenina.bolos', sigla: 'DN', cor: '#ffab2e', escura: true, artes: [
    ['foto', 'calda', 2, 'Olha. *Mas olha* com calma.', ''], ['claro', 'Ninguém lembra da festa. Lembra *do bolo.*'], ['anel', '5', 'Dias *antes.*', 'É o prazo pra encomendar sem susto.'],
    ['papo', 'Cliente *sincero:*', [[0, 'serve quantas pessoas?'], [1, '20.'], [0, 'então é pra mim mesmo.']]], ['fita', 'calda', 6, ['brigadeiro', 'não resolve', 'a vida'], 'Mas *ajuda muito.*'], ['cor', 'Só *um* pedaço. Aham.', 'Vitrine cheia de terça a sábado'],
    ['lista', 'Escolha *sem culpa.*', [['Ninho com morango', 'O que mais sai em festa.'], ['Brigadeiro', 'O que ninguém recusa.'], ['Limão siciliano', 'Pra quem não gosta de doce.']]], ['arvore', 'Bolo da festa', [['Deixar pra véspera', 'Correria', 0], ['Encomendar', 'Aplauso', 1]]], ['foto', 'calda', 13, 'Encomenda *o seu.*', 'Link na bio.', 'fim']] },
  { id: 'petshop', marca: 'Patinha Feliz', user: 'patinhafeliz.pet', sigla: 'PF', cor: '#35b7ff', artes: [
    ['cor', 'Ele rolou na grama *de novo.*', 'A gente resolve'], ['foto', 'agua', 1, 'Banho que ele *quase gosta.*', ''], ['papo', 'Se ele *falasse:*', [[0, 'vamos passear?'], [1, 'VAMOS'], [0, 'no pet shop.'], [1, 'esquece.']]],
    ['lista', 'Sinais de *calor.*', [['Língua muito pra fora', 'Leve pra sombra e dê água.'], ['Procura piso frio', 'Evite passeio ao meio-dia.'], ['Pata quente', 'O asfalto queima. Teste com a mão.']]], ['claro', 'O sofá é *dele.* Você só senta.'], ['fita', 'agua', 5, ['cheiro de', 'cachorro molhado'], 'Só até *aqui.*'],
    ['arvore', 'Banho', [['No quintal', 'Você molhado', 0], ['No pet shop', 'Ele cheiroso', 1]]], ['anel', '8H', 'Portas *abertas.*', 'Buscamos o seu pet em casa.'], ['foto', 'agua', 9, 'Agenda *o banho.*', 'Link na bio.', 'fim']] },
  { id: 'eletricista', marca: 'Volt Elétrica', user: 'volt.eletrica', sigla: 'V', cor: '#ffd21a', escura: true, artes: [
    ['foto', 'raio', 3, 'Disjuntor caindo é *aviso.*', 'Não é defeito.'], ['claro', 'Gambiarra funciona. *Até pegar fogo.*'], ['lista', 'Chame *hoje* se:', [['A tomada esquenta', 'Pare de usar na hora.'], ['A luz pisca sozinha', 'Pode ser mau contato.'], ['O chuveiro dá choque', 'Desligue o disjuntor.']]],
    ['papo', 'Mensagem de *domingo:*', [[0, 'vi um vídeo e troquei a tomada'], [0, 'agora a casa apagou'], [1, 'não mexe em nada. tô indo.']]], ['cor', 'Fio não *avisa* duas vezes.', 'Casas e comércios'], ['anel', '220V', 'Não é *brincadeira.*', 'Desligue antes de mexer.'],
    ['arvore', 'Tomada quente', [['Ignorar', 'Incêndio', 0], ['Chamar', 'Resolvido', 1]]], ['fita', 'raio', 8, ['orçamento', 'na hora', 'sem enrolar'], 'Do quadro *ao chuveiro.*'], ['foto', 'raio', 14, 'Chama *o Volt.*', 'Link na bio.', 'fim']] },
  { id: 'jardinagem', marca: 'Verde Vivo', user: 'verdevivo.jardins', sigla: 'VV', cor: '#6fe04a', escura: true, artes: [
    ['claro', 'Regar todo dia *também mata.*'], ['foto', 'folha', 1, 'O verde *do vizinho* tem dono.', 'E tem jardineiro.'], ['arvore', 'Mato alto', [['Deixar', 'Bicho', 0], ['Cuidar', 'Jardim', 1]]],
    ['anel', '1X', 'Por mês *já resolve.*', 'Corte, poda e adubo em dia.'], ['cor', 'Planta morta *não é* decoração.', 'A gente troca'], ['papo', 'Culpa de *quem?*', [[0, 'minha planta morreu'], [1, 'regou quanto?'], [0, 'era pra regar?']]],
    ['fita', 'folha', 5, ['grama boa', 'começa', 'na raiz'], 'Não na *mangueira.*'], ['lista', 'Poda *na hora certa.*', [['Roseira', 'No fim do inverno.'], ['Cerca-viva', 'A cada dois meses.'], ['Grama', 'Nunca corte rente demais.']]], ['foto', 'folha', 10, 'Pede uma *visita.*', 'Link na bio.', 'fim']] },
]
