# Real Clube Atlético (RCA) · Site oficial

Site institucional do **Real Clube Atlético**, projeto de Aracaju/SE, fundado em 2019, que dá a jovens a oportunidade de disputar Futsal, Fut7 e Futebol, no masculino e no feminino.

O site apresenta o clube a atletas, famílias, torcedores e possíveis apoiadores, e reúne o histórico de competições, atletas e conquistas.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-instal%C3%A1vel-5A0FC8)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como rodar localmente](#como-rodar-localmente)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como atualizar o conteúdo](#como-atualizar-o-conteúdo)
- [Publicação](#publicação)
- [Privacidade dos atletas](#privacidade-dos-atletas)
- [Créditos e direitos](#créditos-e-direitos)

## Funcionalidades

- **Central de jogos** com o último jogo e o próximo agendado.
- **Atletas** com busca, filtro por modalidade, ordenação e ficha individual.
- **Estatísticas** interativas por competição, atleta e adversário.
- **Amistosos** em `historico.js` levam `"amistoso":1`: contam em jogos, gols e confrontos, mas não como competição.
- **Títulos**, comissão técnica e todos os resultados por temporada.
- **O Clube** em formato de enciclopédia, editável por um arquivo JSON.
- **Notícias, fotos e vídeos** (TV RCA).
- **Participação:** inscrição de atletas, apoio, contato e loja com pedido pelo WhatsApp.
- **PWA:** pode ser instalado no celular e tem cache para uso offline básico.
- Layout responsivo, para computador e celular.

## Tecnologias

| Camada | Escolha |
|---|---|
| Interface | HTML5, CSS3 e JavaScript ES6+, sem frameworks |
| Dados | Arquivos `.js` e `.json` versionados no repositório |
| Tipografia | Archivo, hospedada no próprio site |
| Hospedagem | Vercel (site estático) |

Não há etapa de build nem dependências para instalar.

## Como rodar localmente

O projeto precisa ser servido por HTTP. Abrir o `index.html` direto do computador não carrega a página **O Clube**, que lê um arquivo JSON.

```bash
git clone https://github.com/eusougeovani/oficialrca.git
cd oficialrca
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

> Os redirecionamentos do `vercel.json` não são aplicados pelo servidor local. Para testá-los, use `vercel dev` ou uma publicação de pré-visualização.

## Estrutura do projeto

```text
.
├── index.html               Página inicial
├── 404.html                 Página não encontrada
├── pages/                   Páginas internas
│   ├── clube.html           História, símbolos, números e diretoria
│   ├── atletas.html         Lista de atletas
│   ├── estatisticas.html    Estatísticas interativas
│   ├── titulos.html         Conquistas
│   ├── calendario.html      Agenda, resultados e classificação
│   ├── ...                  Notícias, fotos, TV, apoio, contato, loja etc.
│   ├── images/              Escudos, fotos, atletas e patrocinadores
│   └── videos/              Gols e capas dos vídeos
├── assets/
│   ├── css/                 style.css (design system) e historia.css
│   ├── data/clube.json      Conteúdo da página O Clube
│   ├── fonts/               Archivo
│   └── js/
│       ├── data.js          Dados gerais do site
│       ├── articles.js      Texto das notícias
│       ├── historico.js     Competições, jogos e marcas
│       ├── sumulas.js       Relacionados, gols e cartões por partida
│       ├── app.js           Cabeçalho, menu, rodapé e blocos comuns
│       ├── clube.js         Central de jogos, atletas, títulos e comissão
│       ├── historia.js      Página de estatísticas
│       └── wiki.js          Página O Clube
├── sw.js · manifest.json    PWA
├── sitemap.xml · robots.txt SEO
└── vercel.json              Cache e redirecionamentos
```

## Como atualizar o conteúdo

| Para alterar | Edite |
|---|---|
| Página O Clube, ficha e diretoria | `assets/data/clube.json` |
| Jogos, notícias, elenco, patrocinadores, fotos, loja | `assets/js/data.js` |
| Texto completo de uma notícia | `assets/js/articles.js` |
| Filiações do rodapé e emblema de cada competição | `assets/js/data.js` (`filiacoes` e `emblemas`) |
| Competições, resultados e marcas dos atletas | `assets/js/historico.js` |
| Detalhes de cada partida | `assets/js/sumulas.js` |

### Agendar um jogo

Em `data.js`, adicione um item à lista `jogos`:

```json
{
  "campeonato": "Nome da competição",
  "data": "2027-03-10",
  "hora": "15:00",
  "local": "Nome da arena",
  "casa": "RCA",
  "fora": "Adversário",
  "placar": null
}
```

Depois da partida, troque `null` pelo resultado, como `"3 x 1"`. A Central de Jogos se atualiza sozinha. Enquanto a lista não tiver um jogo com placar, o último jogo exibido é o indicado em `ultimoJogo`.

### Elenco da temporada

Preencha `elenco` em `data.js`, por modalidade (`futsal`, `fut7`, `futebol`) e naipe (`masculino`, `feminino`):

```json
{ "num": 10, "nome": "Apelido", "pos": "Ala" }
```

O ano desse elenco é definido em `clube.temporada`. Nesse ano, a página inicial mostra os relacionados; sem relacionados, mostra os 10 atletas com mais jogos.

### Registrar resultados no histórico

Em `historico.js`, cada competição de `camp` tem uma lista `jogos`:

```json
{ "f": "1ª rodada", "o": "id-do-adversario", "p": 3, "c": 1 }
```

`p` e `c` são os gols pró e contra, e o adversário precisa estar cadastrado em `adv`. Use `"wo": "V"` ou `"D"` para W.O. e `"pen": [3, 2]` para shoot-outs. Jogo sem adversário e placar conhecidos usa `{ "f": "Semifinal", "nd": 1, "fim": 1 }` (`fim` marca a eliminação): ele conta no total de jogos e fica fora de vitórias, gols e aproveitamento. Um jogo sem `o` aparece como adversário sem registro.

Os totais por atleta, o ranking de técnicos e os números gerais do clube (`numeros`, em `data.js`) **não são recalculados**: atualize-os junto com os jogos.

### Outros itens

- **Uniformes:** desenhos em `pages/images/uniformes/` e legendas na seção `uniformes` de `clube.json`.

- **Notícias:** cadastre em `noticias` (`data.js`) e escreva o texto em `articles.js` com o mesmo `id`. Fotos em `pages/images/news/`.
- **Patrocinadores:** logo em `pages/images/patrocinio/` e item em `patrocinadores` ou `parceiros`.
- **Loja:** em `loja.produtos`, informe preço e foto e mude `ativo` para `true`. A loja só aparece no menu com algum produto ativo.
- **Documentos de transparência:** salve o PDF em `pages/docs/` e informe o caminho em `governanca`.

## Publicação

1. Faça o commit e o push para o repositório conectado à Vercel.
2. Ao alterar CSS, JavaScript ou dados, aumente `VERSION` em `sw.js` para renovar o cache dos visitantes.
3. Depois da publicação, confira a página inicial, **O Clube** e **Estatísticas**.

## Privacidade dos atletas

Muitos atletas do RCA são menores de idade. Ao contribuir:

- publique apenas o nome esportivo;
- não envie ao repositório fichas de inscrição, documentos, datas de nascimento ou telefones de atletas;
- só publique fotos e vídeos com autorização de uso de imagem, dada pelo responsável no caso de menores.

## Créditos e direitos

Desenvolvido por **GeoCODE Programmer** (Geovani Santos).

Nome, escudo, fotos e vídeos do Real Clube Atlético são do clube e de seus respectivos titulares. As marcas de patrocinadores, parceiros e adversários pertencem aos seus donos. O uso desse material depende de autorização.

**Contato:** [@oficialrca](https://www.instagram.com/oficialrca/)
