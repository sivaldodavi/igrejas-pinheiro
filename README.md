<div align="center">

<img src="static/logo.svg" alt="Igrejas de Pinheiro" width="96" height="96">

# Igrejas de Pinheiro

**Documentando a história do Evangelho em Pinheiro, no Maranhão, através das igrejas (e projetos) locais.**

[![Hugo](https://img.shields.io/badge/Hugo-0.170-ff4088?logo=hugo&logoColor=white)](https://gohugo.io)
[![Site estático](https://img.shields.io/badge/site-100%25%20est%C3%A1tico-2d5e46)](https://pinheiro-igrejas.tecnocivismo.com.br)
[![Licença do conteúdo](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--SA%204.0-1c2b2e)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br)
[![Licença do código](https://img.shields.io/badge/c%C3%B3digo-MIT-7a3e6b)](LICENSE)
[![Contribuições](https://img.shields.io/badge/contribui%C3%A7%C3%B5es-bem--vindas-a24d2b)](https://github.com/tecnocivismo/igrejas-pinheiro/issues/new)

[**Ver o site**](https://pinheiro-igrejas.tecnocivismo.com.br) · [Fichas](https://pinheiro-igrejas.tecnocivismo.com.br/igrejas/) · [Sobre o projeto](https://pinheiro-igrejas.tecnocivismo.com.br/sobre/)

</div>

---

## O que é isto

Um acervo aberto das igrejas evangélicas de **Pinheiro, Maranhão** — a maior cidade da Baixada Maranhense.

Para cada igreja, o site reúne quatro coisas: **onde ela fica** (num mapa de verdade, com coordenadas), **de onde veio** (a história contada por quem viveu), **o que declara crer** e **como se organiza**. Cada informação traz a fonte de onde saiu. Quando um dado não foi confirmado, a ficha diz isso em vez de preencher com suposição.

O site é feito em [Hugo](https://gohugo.io): 100% estático, sem banco de dados, sem back-end, sem rastreamento. Um `git push` na `main` dispara o build no GitHub Actions e publica em [pinheiro-igrejas.tecnocivismo.com.br](https://pinheiro-igrejas.tecnocivismo.com.br).

<div align="center">
  <img src="static/images/presbiteriana.webp" alt="Fachada da Igreja Presbiteriana de Pinheiro" width="380">
  <br>
  <sub>Igreja Presbiteriana de Pinheiro, na Avenida Presidente Dutra — primeira ficha publicada do acervo.</sub>
</div>

## O que já tem no mapa

| Igreja | Denominação | Bairro | Ficha |
| --- | --- | --- | :---: |
| Igreja Presbiteriana de Pinheiro | Presbiteriana (IPB) | Centro | ✅ história completa |
| Primeira Igreja Batista de Pinheiro | Batista | Centro | 📝 aberta para contribuições |
| Catedral das Assembleias de Deus Missão — Ministério de Pinheiro | Assembleia de Deus | Centro | 📝 aberta para contribuições |
| Igreja Adventista do Sétimo Dia — Central | Adventista | Centro | 📝 aberta para contribuições |
| Igreja Adventista do Sétimo Dia — Floresta | Adventista | Floresta | 📝 aberta para contribuições |

A ficha da igreja presbiteriana foi escrita a partir do [documentário dos 31 anos da igreja](https://www.youtube.com/watch?v=bQR_LhKQ_Rw), com depoimentos de membros, filhos de membros e pastores. As demais estão mapeadas com endereço e coordenadas conferidos em mapas públicos: falta a história, e é aí que você entra.

**Projetos sociais** também entram no acervo e no mapa — escolinha de futebol, reforço escolar, distribuição de alimentos, curso profissionalizante —, com ou sem vínculo com uma igreja. Ainda não há nenhum cadastrado.

E há a outra metade do bem feito na cidade: **Graça comum em ação**, a parte do acervo para projetos que **não são cristãos nem ligados a igreja** — escolinha, reforço, mutirão, curso. A tradição reformada chama de graça comum a bondade de Deus que sustenta e faz florescer a vida de todos, crentes ou não; esses projetos entram registrados como são, sem serem apresentados como obra cristã. Também ainda não há nenhum cadastrado.

## Como rodar na sua máquina

Precisa apenas do [Hugo](https://gohugo.io/installation/) (versão estendida não é obrigatória) e do Git.

```bash
git clone https://github.com/tecnocivismo/igrejas-pinheiro.git
cd igrejas-pinheiro
hugo server
```

Abra <http://localhost:1313/>. O servidor recarrega sozinho a cada arquivo salvo.

Para gerar o site final:

```bash
hugo --minify        # saída em public/
```

O repositório inclui um [`mise.toml`](mise.toml) — se você usa [mise](https://mise.jdx.dev), o `mise install` já instala a versão certa do Hugo.

## Estrutura do projeto

```text
igrejas-pinheiro/
├── hugo.toml                 # configuração do site (título, slogan, links)
├── content/
│   ├── sobre.md              # página "Sobre o projeto"
│   ├── igrejas/
│   │   ├── _index.md         # texto de abertura da lista de fichas
│   │   ├── presbiteriana.md  # uma ficha = um arquivo Markdown
│   │   ├── primeira-batista.md
│   │   └── assembleia-de-deus-missao.md
│   ├── projetos/
│   │   └── _index.md         # projetos sociais (igreja com ou sem vínculo)
│   └── graca-comum/
│       └── _index.md         # projetos sem vínculo confessional (graça comum)
├── layouts/
│   ├── index.html            # home: abertura, mapa + lista, cartões
│   ├── _default/
│   │   ├── baseof.html       # esqueleto de todas as páginas
│   │   ├── single.html       # a ficha de uma igreja
│   │   └── list.html         # a lista de fichas
│   └── partials/             # topo, rodapé, <head>, árvore de origem
├── assets/
│   ├── css/main.css          # todo o CSS, sem framework
│   └── js/mapa.js            # Leaflet + OpenStreetMap e filtros
└── static/
    ├── images/               # fotos das igrejas + og.png (prévia social 1200×630)
    ├── logo.svg
    ├── favicon.svg
    └── CNAME                 # pinheiro-igrejas.tecnocivismo.com.br
```

Não há tema externo, nem Node, nem bundler: o CSS e o JS passam pelo pipeline de assets do Hugo (minificação + fingerprint) e viram arquivos estáticos.

## Como contribuir com uma ficha

Cada igreja é **um arquivo** em `content/igrejas/`. Para adicionar a sua, copie o modelo abaixo:

```yaml
---
title: "Nome da igreja"
denominacao: "Batista"          # Presbiteriana | Batista | Assembleia de Deus | Adventista | ...
rotulo: "1ª Batista"            # nome curto que aparece no mapa (opcional)
governo: "Congregacional"       # Presbiteriano | Congregacional | Convencional | Episcopal
vinculo: "Convenção Batista Brasileira"
fundacao: 1987                  # deixe vazio se ninguém sabe ao certo
bairro: "Centro"
endereco: "Rua, número — Pinheiro — MA"
coords:
  lat: -2.5203                  # coordenadas conferidas no mapa
  lng: -45.0807
precisao: "exata"               # "exata" ou "aproximada"
status: "revisao"               # "publicada" depois da revisão da igreja
resumo: "Uma frase que resume a igreja."
fonte: "Entrevista com ..., em novembro de 2026."
origem:                         # de onde a igreja veio
  nome: "Missão da IPB na Baixada Maranhense"
  igreja: ""                    # slug da igreja-mãe (ex.: "presbiteriana"); é o que monta a árvore
ramificacoes:                   # congregações ou igrejas que nasceram desta
  - nome: "Congregação do Bairro Novo"
    bairro: "Bairro Novo"
    ano: 2004
    situacao: "ativa"
linha_do_tempo:
  - ano: "1987"
    titulo: "Primeiro culto"
    texto: "O que aconteceu, contado por quem estava lá."
---

## A história

Texto em Markdown, com as fontes citadas no fim.
```

Depois disso:

1. Abra um `hugo server` e confira a ficha no navegador.
2. Abra um **Pull Request** — ou, se preferir não mexer em código, abra uma [issue](https://github.com/tecnocivismo/igrejas-pinheiro/issues/new) contando a história. Ela é transcrita para o site.
3. A ficha só ganha o selo **publicada** depois que a própria igreja revisa nomes, datas e ênfases.

### Projetos sociais

Projetos ficam em `content/projetos/` e aparecem na home e no mapa com um marcador em losango. Podem estar ligados a uma igreja ou ser independentes:

```yaml
---
title: "Escolinha de futebol do Bairro Novo"
tipo: "Esporte"                 # Esporte | Educação | Assistência | Cultura ...
vinculo: "Assembleia de Deus — Ministério de Pinheiro"   # ou vazio, se independente
igreja: "/igrejas/assembleia-de-deus-missao/"           # opcional: link para a ficha
publico: "Crianças e adolescentes"
quando: "Sábados, 8h"
bairro: "Bairro Novo"
endereco: "Campo da praça ... — Pinheiro — MA"
coords:
  lat: -2.5300
  lng: -45.0900
precisao: "aproximada"
resumo: "Uma frase sobre o projeto."
fonte: "Conversa com o coordenador, em novembro de 2026."
---

## Como funciona

Texto em Markdown.
```

### Graça comum em ação

Projetos **sem vínculo confessional** ficam em `content/graca-comum/`, com página própria, marcador vazado no mapa e filtro “Graça comum”. O critério é negativo: se o projeto é assumidamente cristão ou tem igreja por trás, ele vai para `content/projetos/`; se é só gente fazendo o bem, vai para cá.

```yaml
---
title: "Nome do projeto"
tipo: "Esporte"                 # Esporte | Educação | Assistência | Cultura ...
bairro: "Centro"
endereco: "Rua ... — Pinheiro — MA"
coords:
  lat: -2.5300
  lng: -45.0900
precisao: "aproximada"
resumo: "Uma frase sobre o projeto."
fonte: "Como se soube do projeto, em novembro de 2026."
---

## Como funciona

Texto em Markdown.
```

Não há campo de vínculo: por definição, esses projetos não têm igreja nem denominação por trás.

### Fotos

Envie a foto para `static/images/`, de preferência na largura de 1200 px, com o crédito de quem fotografou no campo `foto_credito`. Fotos de fachada, cultos antigos, atas e boletins são todas bem-vindas — desde que você tenha autorização para publicá-las.

## Princípios editoriais

- **Nada de história inventada.** Campo sem informação fica visivelmente vazio.
- **A igreja tem a palavra final** sobre a própria história.
- **Fonte à vista.** Toda ficha lista o que foi usado, para que qualquer pessoa possa conferir e contestar.
- **Sem hierarquia entre igrejas.** O acervo registra, não ranqueia.
- **Independência.** O projeto não tem vínculo com denominação, convenção ou igreja alguma, e não recebe dinheiro de ninguém.

## Tecnologia

| Peça | Escolha | Por quê |
| --- | --- | --- |
| Gerador | [Hugo](https://gohugo.io) | Um binário, build em milissegundos, saída 100% estática |
| Mapa | [Leaflet](https://leafletjs.com) + [OpenStreetMap](https://www.openstreetmap.org/copyright) | Sem chave de API, sem custo, dados abertos |
| Fontes | [Newsreader](https://fonts.google.com/specimen/Newsreader) e [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible) | Leitura longa e acessibilidade |
| CSS | escrito à mão | Sem framework, sem dependência para quebrar |

Sem cookies, sem analytics, sem JavaScript de terceiros além do mapa.

## Licença

- **Conteúdo** (textos, histórias, fichas): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br) — use, adapte e compartilhe citando a fonte.
- **Código** (layouts, CSS, JS): [MIT](LICENSE).

## Créditos

- Às igrejas e às pessoas que contaram suas histórias.
- Ao documentário dos 31 anos da Igreja Presbiteriana de Pinheiro, base da primeira ficha.
- Aos colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), pela base cartográfica.

---

<div align="center">
<sub>Feito em Pinheiro, Maranhão. A história é contada por muitas vozes.</sub>
</div>
