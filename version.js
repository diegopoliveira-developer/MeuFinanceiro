/**
 * Versionamento interno do projeto, conforme "Basic AI Project Rules.md".
 *
 * Formato: X.Y.Z
 *   - Correção ou ajuste ......... incrementar Z
 *   - Nova funcionalidade ........ incrementar Y, zerar Z
 *   - Alteração estrutural ....... incrementar X, zerar Y e Z
 *
 * Este arquivo NÃO faz parte de nenhum bundle — fica na raiz, fora de `src/`,
 * e não é lido pelo sistema de build. É metadado de projeto.
 *
 * O histórico abaixo pode ser usado para gerar mensagens de commit.
 *
 * Ordem: cronológica, mais recentes ao FINAL — a mesma convenção de
 * `Contextos/Decisoes.md` e `Contextos/Chat.log`.
 */
const VERSION = '1.15.0';

const VERSION_HISTORY = [
    {
        date: '2026-08-15',
        version: '1.0.0',
        description:
            'Estado já publicado antes deste ciclo, conforme o package.json. Sistema em uso ' +
            'familiar: lançamentos mês a mês, parcelas e recorrências, cartões com ciclo real ' +
            'de fatura, veículos, metas e orçamentos, importação de extrato, arquivamento de ' +
            'ano, sincronização com o Google Sheets e login client-side.'
    },
    {
        date: '2026-08-15',
        version: '1.1.0',
        description:
            'Modal de lançamento deixa de fechar ao clicar fora, para não descartar um ' +
            'formulário longo por engano (T1). Parcelas em aberto de um financiamento passam ' +
            'a poder virar lançamento novo ou ser vinculadas a um lançamento já existente, ' +
            'com confirmação parcela a parcela (T2).'
    },
    {
        date: '2026-08-15',
        version: '1.1.1',
        description:
            'Correção relatada pelo usuário: marcar a parcela como paga não atualizava o ' +
            'contador do financiamento. O número exibido passou a ser derivado dos ' +
            'lançamentos, em vez de um campo armazenado que saía de sincronia.'
    },
    {
        date: '2026-08-15',
        version: '1.2.0',
        description:
            'Tooltip mostra a descrição completa do lançamento, somada às observações (T3). ' +
            'Dia de vencimento editável direto na lista (T6). Correção do status "vencido", ' +
            'que marcava atraso no próprio dia do vencimento, e passou a respeitar dia útil ' +
            '(T8). Novo estado "não será pago", que mantém o lançamento no histórico e o tira ' +
            'de todas as somas (T10).'
    },
    {
        date: '2026-08-15',
        version: '1.3.0',
        description:
            'Senha passa a ser guardada como PBKDF2-HMAC-SHA256 com salt e 210.000 iterações, ' +
            'no lugar do SHA-256 simples, e é sincronizada pela aba Config da planilha — a ' +
            'troca de credencial passa a valer em qualquer dispositivo. O formato antigo ' +
            'continua aceito e migra na primeira troca de senha (T9).'
    },
    {
        date: '2026-08-16',
        version: '1.4.0',
        description:
            'Feriados no cálculo do vencimento: os nacionais são calculados, incluindo os ' +
            'móveis derivados da Páscoa, e os municipais/estaduais são cadastrados pelo ' +
            'usuário e salvos na planilha. O deslocamento para o próximo dia útil é em laço, ' +
            'cobrindo emendas (T8b).'
    },
    {
        date: '2026-08-16',
        version: '1.5.0',
        description:
            'Valor do lançamento editável direto na lista, mantendo a validação de valor ' +
            'maior que zero: enquanto o valor digitado é inválido o campo sinaliza, e sair ' +
            'dele descarta em vez de gravar (T7).'
    },
    {
        date: '2026-08-16',
        version: '1.6.0',
        description:
            'Importação de extrato passa a conciliar com o que já existe: linha que bate em ' +
            'mês, tipo e valor com um lançamento pendente sugere marcá-lo como pago em vez de ' +
            'criar um duplicado. A sugestão nunca é aplicada sozinha — o usuário confirma ' +
            'linha a linha, porque casar por valor é ambíguo (T5).'
    },
    {
        date: '2026-08-16',
        version: '1.6.1',
        description:
            'Logotipo oficial substitui a marca desenhada em SVG na barra lateral, na barra ' +
            'superior do mobile e no login; favicon e ícone de iOS gerados a partir da marca ' +
            'recortada. Arquivos derivados em public/ e originais preservados em src/assets/.'
    },
    {
        date: '2026-08-16',
        version: '1.7.0',
        description:
            'Nova aba Cartões: uma fatura por vez, com KPIs, período de compras que a fatura ' +
            'cobre, gráfico mês a mês, composição por categoria e a lista das compras. O ' +
            'critério do que cai em cada fatura foi centralizado numa única função, também ' +
            'usada pelo painel do Dashboard, para as duas telas não discordarem (T4).'
    },
    {
        date: '2026-08-16',
        version: '1.7.1',
        description:
            'Versão do logotipo para fundo escuro, escolhida automaticamente conforme o fundo, ' +
            'e remoção da placa clara que servia de contorno enquanto só existia a arte ' +
            'colorida.'
    },
    {
        date: '2026-08-16',
        version: '1.8.0',
        description:
            'Modo noturno com seletor de três opções (Claro, Escuro e Sistema), preferência ' +
            'salva no navegador e na planilha. Internamente, os tokens de cor deixaram de ser ' +
            'hexadecimais e passaram a apontar para variáveis CSS, com as duas paletas ' +
            'definidas em index.css — mudança estrutural na base do estilo, feita sem alterar ' +
            'os cerca de 530 pontos que usam cor. O tema claro permanece idêntico ao anterior.'
    },
    {
        date: '2026-08-16',
        version: '1.9.0',
        description:
            'Credencial de acesso definitiva no código-fonte, guardada apenas como hash PBKDF2 ' +
            'com salt — a senha não existe em nenhum arquivo do repositório. Com isso, a ' +
            'sincronização da credencial pela planilha foi removida: o hash deixa de trafegar, ' +
            'e a planilha não consegue mais impor uma credencial. Em contrapartida, uma troca ' +
            'de senha feita pela interface volta a valer só no navegador onde foi feita.'
    },
    {
        date: '2026-08-16',
        version: '1.9.1',
        description:
            'O app passa a abrir no mês corrente. A constante do mês inicial estava fixa em ' +
            'Julho, herdada do mês em que a planilha legada foi migrada, e fazia o app abrir ' +
            'sempre em Julho independentemente da data.'
    },
    {
        date: '2026-08-16',
        version: '1.9.2',
        description:
            'O ano inicial também passa a vir do relógio, pela mesma regra do mês — era fixo ' +
            'em 2026. Vale só como ponto de partida: havendo ano salvo no navegador ou na aba ' +
            'Config da planilha, é ele que manda. Acrescentado ainda o cabeçalho obrigatório ' +
            'de arquivo em src/, com o marcador correto de cada linguagem.'
    },
    {
        date: '2026-08-16',
        version: '1.9.3',
        description:
            'Quatro correções relatadas pelo usuário: pílulas do banner de alerta ilegíveis no ' +
            'tema escuro (usavam branco literal); seletor de tema transbordando a barra lateral ' +
            'e cores presas na troca de tema (o navegador não reanima transição quando muda a ' +
            'variável CSS por trás dela); categoria apagada ressuscitando do seed a cada sessão ' +
            'e sendo regravada na planilha; e tela de carregamento durante a primeira ' +
            'sincronização, no lugar do conteúdo vazio. Corrigida junto a barra lateral, que ' +
            'sumia ao redimensionar a janela para além de 1024px.'
    },
    {
        date: '2026-12-02',
        version: '1.10.0',
        description:
            'Lista de lançamentos passa a ser ordenável por qualquer coluna, com volta à ordem ' +
            'padrão no terceiro clique; status ordena por urgência e vencimento pela data ' +
            'efetiva, já com fim de semana e feriado empurrados. E o valor das parcelas em ' +
            'aberto de um parcelamento passa a poder ser alterado, sem tocar no que já foi ' +
            'pago — o agregado do card foi corrigido para suportar parcelas com valores ' +
            'diferentes entre si.'
    },
    {
        date: '2026-12-10',
        version: '1.11.0',
        description:
            'O ano deixa de ser uma trava e passa a ser navegação: seletor de ano compartilhado ' +
            'por Dashboard, Lançamentos, Cartões e Relatório Anual, com o ano corrente e os ' +
            'futuros editáveis e os arquivados ainda somente leitura. Navegar não altera o ano ' +
            'de trabalho, que segue sendo o alvo do "Arquivar ano". Corrige uma perda silenciosa ' +
            'de dado: uma compra parcelada lançada em dezembro criava apenas a primeira parcela ' +
            'e descartava as demais, que agora atravessam a virada do ano — o mesmo valia para ' +
            'as parcelas de financiamento de veículo. Arquivar o ano passa a preservar o que já ' +
            'estava lançado no ano seguinte, em vez de levar tudo junto. A fatura de cartão ' +
            'continua enxergando além do ano, para a compra de dezembro cair na fatura de ' +
            'janeiro. Também corrige o "restam" de um parcelamento, que multiplicava tudo pelo ' +
            'valor da próxima parcela em aberto e mentia quando as parcelas tinham valores ' +
            'diferentes, e a importação de extrato, que descartava o ano da data lida.'
    },
    {
        date: '2026-12-10',
        version: '1.12.0',
        description:
            'Parcelamento em andamento passa a ser atualizável por inteiro, não só no valor: ' +
            'descrição, categoria, subcategoria, dia de vencimento e cartão vinculado podem ser ' +
            'alterados de uma vez nas parcelas em aberto — antes, corrigir a categoria de um ' +
            'parcelamento de 12x exigia editar doze lançamentos um por um. A alteração vale do ' +
            'MÊS ATUAL em diante, e não mais da parcela em aberto mais antiga, que com parcelas ' +
            'atrasadas caía num mês já passado; as atrasadas seguem escolhíveis. São aplicados ' +
            'só os campos efetivamente alterados, e a tela lista quais são antes de confirmar. ' +
            'Parcela já paga continua intocada.'
    },
    {
        date: '2026-12-10',
        version: '1.12.1',
        description:
            'Correção encontrada no primeiro deploy: a Content Security Policy de produção ' +
            'barrava o script inline que aplica o tema antes da primeira pintura, de modo que ' +
            'o modo noturno não era aplicado no carregamento. Funcionava no servidor de ' +
            'desenvolvimento, que não tem CSP. O script passou a ser um arquivo ' +
            '(public/theme-init.js), coberto por script-src \'self\' — sem enfraquecer a ' +
            'política com unsafe-inline nem fixar o hash do bloco, que voltaria a quebrar em ' +
            'silêncio se o script fosse editado.'
    },
    {
        date: '2026-12-10',
        version: '1.13.0',
        description:
            'Botão para completar parcelas que nunca chegaram a ser criadas. As séries feitas ' +
            'antes da 1.12.0 perderam as parcelas que cairiam no ano seguinte, porque a ' +
            'geração parava em dezembro — elas não existiam nem no app nem na planilha. O ' +
            'aviso aparece em Parcelas & Recorrências quando há o que corrigir, com ' +
            'pré-visualização do que será criado: série por série, quantas parcelas, de quando ' +
            'até quando e quanto somam. O reparo continua depois da última parcela existente e ' +
            'usa os campos dela como molde, sem tocar no que já foi pago e sem preencher ' +
            'buraco no meio. Na lista de parcelas de uma série que atravessa a virada do ano, ' +
            'o rótulo passou a mostrar o ano.'
    },
    {
        date: '2026-12-10',
        version: '1.14.0',
        description:
            'Comando "repetir no próximo mês" na linha do lançamento: cria a cópia direto no ' +
            'mês seguinte, com os mesmos dados e ainda não paga, de um clique. Diferente do ' +
            '"duplicar", que abre o formulário no mesmo mês para conferência. O mês de destino ' +
            'vem do ordinal, então em dezembro a cópia nasce em janeiro do ano seguinte. Não ' +
            'leva a ligação com série de parcelas nem a marca de "não será pago". Como o ' +
            'lançamento nasce num mês fora da tela, a linha mostra por alguns segundos onde ' +
            'ele foi criado.'
    },
    {
        date: '2026-12-10',
        version: '1.15.0',
        description:
            'As setas de navegação passaram a andar mês a mês onde há mês à vista ' +
            '(Lançamentos, Cartões e o Dashboard em escopo mensal), atravessando a virada do ' +
            'ano num clique só: de dezembro vão direto para janeiro do ano seguinte. Antes ' +
            'pulavam o ano inteiro, e sair de dezembro para janeiro exigia dois cliques em ' +
            'controles diferentes. O ano específico se escolhe pelo seletor ao lado, que ' +
            'continua ali. No Relatório Anual e no Dashboard em escopo "Ano completo" elas ' +
            'seguem anuais, por não haver mês para andar. O título de cada seta diz o destino.'
    },
];

// Exposto de forma inofensiva caso algum script queira ler a versão.
if (typeof window !== 'undefined') {
    window.__MEUFINANCEIRO_VERSION__ = VERSION;
}
