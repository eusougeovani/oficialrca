# RCA · Real Clube Atlético — site oficial

Site institucional do Real Clube Atlético (futsal, fut7 e feminino · Aracaju/SE).
HTML5 + CSS3 + JavaScript ES6+ puro, sem build. Publicação estática (Vercel).

## Estrutura

```
index.html              Home
pages/equipes.html      Futsal, Fut7 e Futebol (masculino e feminino)
pages/seja-rca.html     Inscrição ("Quero jogar")
pages/calendario.html   Agenda, classificação e onde assistir
pages/clube.html        Projeto, história, diretoria, símbolos e hino
pages/estatisticas.html Atletas, títulos, campanhas e recordes
pages/*.html            Notícias, apoio, contato, transparência, fotos, loja
assets/css/style.css    Design system único
assets/js/data.js       Dados editáveis
assets/js/app.js        Cabeçalho, rodapé e renderização
assets/fonts/           Archivo (hospedada no próprio site)
vercel.json             Redireciona os endereços antigos para as páginas novas
```

## Como atualizar (tudo em `assets/js/data.js`)

- **Jogos:** adicione em `jogos` →
  `{ campeonato:'Super7 Sergipe', data:'2026-04-12', hora:'16h', casa:'RCA', fora:'Adversário', local:'Ginásio X', placar:'3 × 1' }` (omita `placar` para jogo futuro).
- **Elenco:** `elenco.futsal | fut7 | futebol` → `masculino` ou `feminino` →
  `{ num:10, nome:'Fulano', pos:'Ala', capitao:false, foto:'images/jogadores/fulano.jpg' }`.
  `{ num:10, nome:'Fulano', pos:'Ala', gols:0, jogos:0, capitao:false }`.
- **Notícias:** adicione o item em `noticias` e o texto (HTML) em `articles.js` com a mesma chave `id`. Foto em `pages/images/news/`.
- **Diretoria:** preencha `nome` nos cargos de `diretoria`.
- **Documentos de governança:** coloque o PDF em `pages/docs/` e informe o caminho em `arquivo` (ex.: `"docs/estatuto.pdf"`).
- **Patrocinadores:** logo em `pages/images/patrocinio/` + item em `patrocinadores`/`parceiros`.
- **Fotos:** itens em `galeria`.

## Novos módulos (2027)

Tudo é configurado em `assets/js/data.js`.

- **Calendário 2027:** `calendario2027` → `{ nome:'Sergipano Fut7', mes:'Abril', mod:'Fut7', status:'confirmado' }`. Vazio = aviso “calendário em definição”.
- **Classificação:** `classificacao` → `{ competicao:'Sergipano Fut7 2027', atualizado:'2027-05-10', tabela:[{time:'RCA',v:3,e:1,d:0,gp:10,gc:3}], artilheiros:[{nome:'Fulano',time:'RCA',gols:5}] }`. Pontos, jogos e saldo são calculados sozinhos, e a linha do RCA fica destacada.
- **Loja (pedido pelo WhatsApp):** `loja.produtos` →
  `{ id:'camisa-titular', ativo:true, nome:'Camisa Titular', preco:149.9, categoria:'Uniformes', descricao:'Laranja oficial', tamanhos:['P','M','G','GG'], imagem:'images/loja/camisa.jpg', esgotado:false }`.
  Já existem 10 produtos modelo com `ativo:false` (ocultos): preencha `preco`, coloque a foto em `pages/images/loja/` e mude para `ativo:true`.
  `id` precisa ser único; `preco: null` mostra “Consulte”; `tamanhos` é opcional. O carrinho fica salvo no navegador do cliente e o pedido sai como mensagem pronta no WhatsApp do clube.
- **Cotas de patrocínio:** `cotas` → nome, `valor` (texto livre, vazio = “Sob consulta”), `periodo`, `destaque` e `beneficios`.
- **Perfil de jogador:** gerado automaticamente a partir de `jogadores` (`jogador.html?id=nome`). Campos opcionais por jogador: `foto` (ex.: `images/jogadores/joaquim.jpg`), `bio` e `num` (camisa).
- **Lista de transmissão:** em `clube.canalWhatsApp` coloque o link do Canal/Comunidade do WhatsApp. Vazio = o botão abre uma conversa com o clube pedindo a inclusão.
- **Plataformas de transmissão:** `plataformas` (Instagram, TikTok, YouTube).

Ao publicar mudanças em CSS/JS, aumente `VERSION` em `sw.js`.

## Rodar localmente
`python3 -m http.server 8000` e abra http://localhost:8000


Observações: os números da home e do hero estão escritos em `index.html`. A Loja aparece no menu quando houver ao menos um produto com `ativo:true`.

## História e números (pages/estatisticas.html)

Os dados ficam em `assets/js/historico.js`: `camp` (competições e jogos), `adv` (adversários), `rank`, `times`, `tecnicos` e `cidades`.
Para registrar um jogo, acrescente em `camp[].jogos`: `{"f":"1ª rodada","o":"nc","p":3,"c":1}` (W.O.: `"wo":"V"` ou `"D"`; shoot-outs: `"pen":[3,2]`).
Totais, confrontos e resumos são calculados a partir dos jogos. Os rankings (`rank`) e os totais por atleta (`data.js > jogadores`) são editados à mão.
Depois de publicar mudanças, aumente `VERSION` no `sw.js`.
