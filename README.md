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
  acessos/                painel, tabela e login
  ui/                     utilitários visuais (revelação ao rolar)
lib/
  robo/                   cinemática inversa e o contorno de Portugal
  portugal/               eventos do easter egg
  acessos/                armazenamento, autenticação, rastreador e formatação
  github.ts               repositórios recentes
styles/                   base, site, robo, portugal e admin
data/content.ts           todos os textos
```

## Onde editar

- `data/content.ts`: textos (sobre, ferramentas, trajetória, projetos, links, curiosidades).
  O campo `perfil.foto` aponta para o avatar do GitHub; para trocar, coloque a imagem em `public/`.
- `styles/base.css`: cores, fontes e curvas de animação (tokens no topo).
- `lib/robo/cinematica.ts`: tamanho dos elos e o desenho automático do braço.

## Acessos

O site registra, de forma anônima, pageviews, cliques e saídas. Para ver os dados, abra
`/dashboard/acessos` (painel) ou `/acessos` (registros) e entre com o `ACESSOS_TOKEN`. O login vira
um cookie `httpOnly`; o token nunca vai para o navegador. A API também aceita `?token=` para scripts.
Veja `.env.example`.

## 🇵🇹

Há quatro entradas secretas: uma palavra bem portuguesa, as coordenadas do rodapé (é na Madalena do
Mar), sete cliques no sobrenome certo e um código antigo. Qualquer uma abre o modo Portugal: a página
vira verde e vermelha num corte circular, sobem fogos, o fundo ganha azulejos, uma caravela atravessa
a tela e o braço larga o desenho para traçar o contorno de Portugal segurando um pastel de nata.
O cartão conta quantas entradas você já achou. `Esc` desliga. O console dá uma dica.
