# Projeto Cantinex — manutenção do site

## Abrir
Extraia o ZIP inteiro. Abra `index.html` no navegador. Não mova o HTML sozinho: ele depende dos arquivos vizinhos. Não é necessário instalar Node, nem executar um servidor. Opcionalmente, publique a pasta em uma hospedagem estática.

## Arquivos
- `index.html`: estrutura da página e carregamento dos scripts.
- `cards.js`: categorias (`CATS`), catálogo de imagens (`LOGOS`), artigos (`ART`) e cards em produção (`SOON`). É o arquivo que deve ser editado para atualizar conteúdo.
- `styles.css`: identidade visual, temas, foto do hero, tamanhos dos cards e responsividade.
- `app.js`: renderização, filtros, leitura, gráficos e recomendações.
- `assets/logos/`: imagens locais das fontes e da IBMEX.
- `assets/predios-referencia.jpg`: recorte fotográfico da referência fornecida, usado se a foto principal não carregar.

## Cadastrar um artigo
Copie um objeto existente no array `ART` de `cards.js`, separe os objetos por vírgula e use um `id` único (sem espaços). Exemplo de estrutura — os textos entre colchetes são placeholders, substitua antes de publicar:

```js
{
  id: "novo-artigo",
  cat: "delivery",
  tags: ["delivery", "operacao"],
  icon: "moto",
  tint: "a",
  src: "Abrasel",
  title: "[Título do artigo]",
  sub: "[Resumo com dado comprovado]",
  img: ["Abrasel"],
  leadSource: { label: "Segundo a Abrasel,", url: "[URL da pesquisa]" },
  text: ["[Dado e sua interpretação para o restaurante.]"],
  paragraphSources: [{ label: "De acordo com a Abrasel,", url: "[URL da pesquisa]" }],
  viz: [],
  recs: ["[Recomendação prática]"],
  fontes: [{ n: "[Título da pesquisa]", url: "[URL da pesquisa]", d: "[Ano e detalhe do indicador]" }]
}
```

`cat` corresponde ao `id` de uma categoria existente em `CATS`. `tags` alimenta a recomendação. `paragraphSources` acompanha a ordem dos parágrafos em `text`. Use `viz: []` se o artigo não precisar de gráfico. Os tipos existentes de visualização são `bars`, `stats`, `split`, `waffle`, `rank`, `week` e `table` (tabela com `head` e `rows`, usada nas projeções do Focus); copie um exemplo do próprio arquivo para manter a estrutura correta. Os links devem ser URLs reais. A lista `SOON` é para itens ainda não publicados; ao publicar, retire o respectivo objeto dela e adicione o artigo completo em `ART`.

## Atualizar ou adicionar uma logo
Salve a imagem em `assets/logos/`. Cadastre em `LOGOS`:

```js
"Minha Fonte": { "name": "Minha Fonte", "url": "assets/logos/minha-fonte.png" }
```

No artigo, use `img: ["Minha Fonte"]`. Para duas logos, use dois nomes. O layout mostra até duas imagens e prioriza as locais quando disponíveis. A fonte textual e as referências continuam presentes. Em caso de erro de carregamento, o nome da instituição é exibido. As imagens Harmo e IBGE ainda usam endereços externos, herdados da versão anterior.

## Atualizar os artigos
Altere os campos do objeto correspondente, salve e recarregue a página. Não duplique o card em outras seções: recomendações, grade, filtros e leitor usam a mesma base. Preserve o `id` para não invalidar links e histórico local. O progresso e a preferência de tema são armazenados no navegador (`localStorage`), não em um banco de dados remoto.

## Foto de abertura
Fotografia principal: Hanson Lu / Unsplash, https://unsplash.com/photos/low-angle-photography-of-buldings-ac_QmQkI5zA . A URL da imagem está em `styles.css`, na regra `.hero-visual::before`. O ambiente de criação não permitiu baixar o original, portanto a foto principal depende de internet; há um recorte local da imagem de referência para fallback. O fade lateral e os filtros de saturação, brilho e contraste são aplicados no CSS, com variações para tema claro e escuro. A foto é decorativa e não representa necessariamente Belo Horizonte.

## Verificação
A sintaxe dos scripts foi conferida com Node. O navegador do ambiente bloqueou a abertura de páginas locais e do endereço de teste, portanto a conferência visual e funcional deve ser feita em seu navegador.
