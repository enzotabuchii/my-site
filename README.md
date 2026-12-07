# Enzo Seiji Delgado Tabuchi

Site pessoal em Next.js 16 (App Router) + TypeScript.

O destaque é um braço robótico de dois eixos, resolvido por cinemática inversa, que segue o cursor
e deixa um rastro como uma plotter. Ele só responde dentro do próprio quadro, então não interfere na
navegação. Os projetos recentes do GitHub são buscados pela API no servidor e atualizados a cada hora.

## Rodando

```bash
pnpm install
pnpm dev
pnpm build && pnpm start
pnpm typecheck
```

Requer Node.js 26.14.0 e pnpm 12.26.0 ou mais novos (veja `.nvmrc` e `engines` no `package.json`).

## Estrutura

```
app/
  layout.tsx              html, fontes e estilos base
  (site)/                 página pública + rastreador de acessos
  (admin)/                /acessos e /dashboard/acessos, protegidas por login
  api/acessos/route.ts    grava (POST), lista (GET) e apaga (DELETE) eventos
components/
  site/                   cabeçalho, hero, seções e rodapé
  robo/                   o braço robótico
  portugal/               o easter egg
  quiz/                   o quiz da seção 05
  som/                    botão de som e o "tic" dos cliques
  radio/                  a rádio (player do Spotify)
  acessos/                painel, tabela e login
  ui/                     utilitários visuais (revelação ao rolar)
lib/
  robo/                   cinemática inversa e o contorno de Portugal
  portugal/               eventos do easter egg
  som/                    sintetizador (Web Audio, sem arquivos de áudio)
  acessos/                armazenamento, autenticação, rastreador e formatação
  github.ts               repositórios recentes
styles/                   base, site, robo, portugal, quiz, radio e admin
data/content.ts           todos os textos
```

## Onde editar

- `data/content.ts`: textos (sobre, ferramentas, trajetória, projetos, links, curiosidades, quiz) e as
  estações da rádio. Para trocar uma playlist, cole o código que vem depois de `/playlist/` no link do Spotify.
  No quiz, a primeira opção de cada pergunta é a certa; a ordem é embaralhada na tela.
  O campo `perfil.foto` aponta para o avatar do GitHub; para trocar, coloque a imagem em `public/`.
- `styles/base.css`: cores, fontes e curvas de animação (tokens no topo).
- `lib/robo/cinematica.ts`: tamanho dos elos e o desenho automático do braço.

## Som, rádio e quiz

O botão **Rádio**, no canto inferior esquerdo, abre um player do Spotify com quatro estações: Rock
Nacional, Arraial (música de festa portuguesa), Portugal Hoje e Rock Clássico. O player só carrega
quando alguém abre a rádio, e continua tocando com o painel fechado. Sem login no Spotify ele toca
trechos de 30 segundos. No modo Portugal, o cartão tem um botão que põe o Arraial a tocar.

O botão no cabeçalho liga o som, que começa desligado e lembra a escolha. Tudo é sintetizado na hora
com a Web Audio API: um tic nos cliques, o zumbido do servo quando você conduz o braço (o tom segue a
velocidade das juntas), acerto e erro no quiz, fanfarra e fogos no modo Portugal.

A seção 05 é um quiz com perguntas sobre o que está na própria página. O recorde fica no navegador e
quem gabarita ganha um botão que abre o modo Portugal.

## Acessos

O site registra, de forma anônima, pageviews, cliques e saídas. Para ver os dados, abra
`/dashboard/acessos` (painel) ou `/acessos` (registros) e entre com o `ACESSOS_TOKEN`. O login vira
um cookie `httpOnly`; o token nunca vai para o navegador. A API também aceita `?token=` para scripts.
Veja `.env.example`.

## 🇵🇹

Há cinco entradas secretas: uma palavra bem portuguesa, as coordenadas do rodapé (é na Madalena do
Mar), sete cliques no sobrenome certo, um código antigo e gabaritar o quiz. Qualquer uma abre o modo Portugal: a página
vira verde e vermelha num corte circular, sobem fogos, o fundo ganha azulejos, uma caravela atravessa
a tela e o braço larga o desenho para traçar o contorno de Portugal segurando um pastel de nata.
O cartão conta quantas entradas você já achou. `Esc` desliga. O console dá uma dica.
