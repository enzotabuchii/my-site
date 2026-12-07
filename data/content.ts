export const perfil = {
  nome: ["Enzo", "Seiji", "Delgado", "Tabuchi"],
  nomeCompleto: "Enzo Seiji Delgado Tabuchi",
  resumo:
    "Desenvolvedor back-end e estudante de Ciência da Computação na FIAP. Gosto de software que mexe coisas no mundo real.",
  cargo: "Analista de TI Jr",
  empresa: "Instituto J&F",
  cidade: "São Paulo",
  github: "enzotabuchii",
  coordenadas: "32° 42′ 01.2″ N, 17° 08′ 03.2″ W",
  foto: "https://avatars.githubusercontent.com/u/158285125?v=4",
};

export const links = [{ nome: "GitHub", url: "https://github.com/enzotabuchii", handle: "@enzotabuchii" }];

export const sobre = [
  "Trabalho como Analista de TI Jr no Instituto J&F, construindo e mantendo APIs e serviços de back-end. No dia a dia isso quer dizer Node.js, NestJS e TypeScript, conversando com MySQL, SQL Server e PostgreSQL.",
  "Na FIAP, curso o bacharelado em Ciência da Computação e aproveito os Challenges para liderar times e testar ideias com empresas de verdade. Fora da tela, o que me puxa é robótica e automação: Arduino, visão computacional e sistemas que tomam decisões sozinhos.",
];

export const stack: { grupo: string; itens: string[] }[] = [
  { grupo: "Linguagens", itens: ["TypeScript", "JavaScript", "Java", "Python", "C++"] },
  { grupo: "Back-end", itens: ["Node.js", "NestJS", "Spring Boot", "GraphQL", "Prisma"] },
  { grupo: "Dados", itens: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Redis", "Firebase"] },
  { grupo: "Infra", itens: ["Docker", "Linux", "AWS", "Azure", "GCP"] },
  { grupo: "Front-end", itens: ["React", "Next.js", "HTML", "CSS"] },
  { grupo: "Robótica e IA", itens: ["Arduino", "OpenCV", "Scikit-Learn", "Ollama"] },
];

export const carreira = [
  {
    quando: "Hoje",
    titulo: "Analista de TI Jr, back-end",
    onde: "Instituto J&F",
    texto: "APIs e serviços de back-end com NestJS, integrados a bancos MySQL, SQL Server e PostgreSQL.",
  },
  {
    quando: "Finalizado em 2026",
    titulo: "Líder do time 'Vencedores do Next'",
    onde: "FIAP Challenge com a GoodWe",
    texto: "Liderança do grupo de cinco pessoas, o projeto não foi o vencedor, mas aprendi muito com a experiência.",
  },
  {
    quando: "Em curso",
    titulo: "Bacharelado em Ciência da Computação",
    onde: "FIAP",
    texto: "Estruturas de dados, machine learning, computação aplicada e engenharia de software.",
  },
];

export const projetos: { nome: string; papel: string; texto: string; tags: string[]; url: string }[] = [
  {
    nome: "GoodWe Challenge | 2026",
    papel: "Líder, back-end e IA",
    texto:
      "Plataforma FIAP Challenge com a GoodWe, fabricante de inversores solares. API com as regras de negócio, interface web e app, tudo em TypeScript.",
    tags: ["TypeScript", "NestJS", "IA"],
    url: "https://github.com/vencedoresdonext/vencedoresdonext",
  },
  {
    nome: "Mission Control AI, ORBIMESH",
    papel: "Projeto da Global Solution",
    texto:
      "Monitora a telemetria de uma missão espacial simulada, dispara alertas e pede a um Llama 3.2 rodando local uma análise do que está dando errado.",
    tags: ["Python", "Ollama", "LLM"],
    url: "https://github.com/enzotabuchii/GS1-IA-FIAP",
  },
  {
    nome: "Visão computacional com OpenCV",
    papel: "Estudo",
    texto: "Detecção e processamento de imagens: o primeiro passo para dar olhos a um robô.",
    tags: ["Python", "OpenCV"],
    url: "https://github.com/enzotabuchii/alura-visao-computacional-opencv",
  },
];

export const curiosidadesPortugal = [
  "A freguesia de Madalena do Mar foi fundada por Henrique Alemão, que na verdade seria Ladislau III, o Rei da Polónia. Após sobreviver à Batalha de Varna (1444), ele terá fugido e escondido a sua identidade, recebendo terras do descobridor João Gonçalves Zarco.",
  "Ao norte de Portugal, A Aldeia Nova do Barroso não nasceu organicamente. Ela foi planeada e construída de raiz em 1944 pela Junta de Colonização Interna de Salazar. O objetivo era povoar os terrenos baldios de Trás-os-Montes e criar casais agrícolas sustentáveis.",
  "Em 1566, quando piratas e corsários franceses atacaram e saquearam violentamente a cidade do Funchal, as freiras do Convento de Santa Clara fugiram para o interior da ilha. Encontraram neste vale profundo e isolado um esconderijo perfeito, invisível a partir do mar, o Curral das Freiras.",
  "A ilha do Corvo no arquipélago de Açores, embora faça parte do território português e europeu, o Corvo assenta sobre a Placa Tectónica Americana, o que significa que se move milímetros por ano em direção oposta ao continente europeu.",
  "É muito comum ver flamingos na Ria de Aveiro. No entanto, uma curiosidade biológica local é que muitos deles são brancos ou muito claros, e não rosados. Isso acontece porque a dieta deles na ria é menos rica em pequenos crustáceos com betacaroteno.",
];

// Quiz da seção 05. A primeira opção de cada pergunta é a certa; a ordem é embaralhada na tela.
export const quiz: { id: string; pergunta: string; opcoes: string[]; explicacao: string }[] = [
  {
    id: "empresa",
    pergunta: "Onde o Enzo trabalha hoje?",
    opcoes: ["Instituto J&F", "GoodWe", "FIAP", "Orbimesh"],
    explicacao: "Analista de TI Jr no Instituto J&F, cuidando de APIs e serviços de back-end.",
  },
  {
    id: "framework",
    pergunta: "Qual framework de back-end aparece no dia a dia dele?",
    opcoes: ["NestJS", "Django", "Laravel", "Ruby on Rails"],
    explicacao: "Node.js com NestJS e TypeScript, conversando com MySQL, SQL Server e PostgreSQL.",
  },
  {
    id: "braco",
    pergunta: "Quantos graus de liberdade tem o braço robótico lá do topo?",
    opcoes: ["2", "3", "4", "6"],
    explicacao: "Dois elos, duas juntas. A posição de cada uma sai da cinemática inversa a cada quadro.",
  },
  {
    id: "challenge",
    pergunta: "Com qual empresa foi o FIAP Challenge que ele liderou?",
    opcoes: ["GoodWe", "Embraer", "Nubank", "Petrobras"],
    explicacao: "A GoodWe fabrica inversores solares. O time era o 'Vencedores do Next', com cinco pessoas.",
  },
  {
    id: "llm",
    pergunta: "No Mission Control AI, qual modelo analisa a telemetria rodando local?",
    opcoes: ["Llama 3.2", "GPT-4", "Gemini", "Mistral 7B"],
    explicacao: "Um Llama 3.2 servido pelo Ollama, na própria máquina, sem depender de API externa.",
  },
  {
    id: "visao",
    pergunta: "Qual biblioteca ele estudou para dar 'olhos' a um robô?",
    opcoes: ["OpenCV", "Pandas", "Three.js", "Socket.IO"],
    explicacao: "OpenCV, para detecção e processamento de imagens.",
  },
  {
    id: "coordenadas",
    pergunta: "As coordenadas no rodapé apontam para onde?",
    opcoes: ["Madalena do Mar, na Madeira", "Lisboa", "Porto", "Ponta Delgada, nos Açores"],
    explicacao: "32° 42′ N, 17° 08′ W: Madalena do Mar, na costa sul da ilha da Madeira. Já experimentou clicar nelas?",
  },
];

// Estações da rádio (botão ♪ no canto da tela). Cada uma é uma playlist pública do Spotify:
// para trocar, copie o link da playlist no Spotify e cole aqui só o código depois de /playlist/.
export const estacoes: { id: string; nome: string; descricao: string; bandeira: string; playlist: string }[] = [
  {
    id: "rock-nacional",
    nome: "Rock Nacional",
    descricao: "Os clássicos do rock brasileiro dos anos 80, 90 e 2000.",
    bandeira: "🇧🇷",
    playlist: "5Me9UnTwWnPA2FuTgUKzIy",
  },
  {
    id: "arraial",
    nome: "Arraial",
    descricao: "Música de festa portuguesa: Quim Barreiros, Emanuel e companhia.",
    bandeira: "🇵🇹",
    playlist: "6NMYZeFFMs8PFdlsqKyTRM",
  },
  {
    id: "portugal-hoje",
    nome: "Portugal Hoje",
    descricao: "O que toca em Portugal agora: Calema, Bárbara Bandeira e outros.",
    bandeira: "🇵🇹",
    playlist: "5Fyd4vDNVL5JdJiLzgOLfY",
  },
  {
    id: "rock-classico",
    nome: "Rock Clássico",
    descricao: "Queen, Led Zeppelin, AC/DC, Stones e o resto da turma.",
    bandeira: "🎸",
    playlist: "37i9dQZF1DWXRqgorJj26U",
  },
];
