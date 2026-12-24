# Carrinho da Lúcia — Cardápio Digital

Cardápio digital **somente leitura**, responsivo e mobile-first, feito em HTML5, CSS3 e JavaScript puro (sem frameworks, sem build e sem backend). Foi pensado para ser aberto pelo celular a partir de um QR Code e publicado gratuitamente no **GitHub Pages**.

> Não há carrinho, pedidos, pagamentos ou cadastro. A página apenas exibe categorias, itens, sabores e valores.

---

## Estrutura de arquivos

```
digital/
├── index.html                  Página única (hero, sprite SVG com o logo e ícones, rodapé)
├── css/
│   └── style.css               Todo o estilo (mobile-first, tablet e desktop)
├── js/
│   ├── menu-data.js            Dados do cardápio (único arquivo a editar para mudar itens/preços)
│   └── script.js               Renderização do cardápio + navegação, rolagem suave e voltar ao topo
├── assets/
│   ├── favicon.svg             Ícone do site
│   ├── apple-touch-icon.png    Ícone 180×180 para celulares (iOS/Android)
│   ├── og-image.png            Imagem 1200×630 para compartilhamento (WhatsApp, redes sociais)
│   └── fonts/                  Fontes self-hosted em woff2 (Baloo 2, Plus Jakarta Sans e Pacifico)
└── README.md
```

Todos os caminhos são **relativos** — o site funciona em qualquer subpasta (inclusive em `https://usuario.github.io/repositorio/`).

---

## Ver localmente

Não precisa de instalação. Basta abrir o `index.html` no navegador ou, para simular um servidor como o do GitHub Pages:

```bash
cd digital
python -m http.server 8123
# abra http://localhost:8123
```

> Para testar no celular pela rede local, use `python -m http.server 8123 --bind 0.0.0.0` e acesse `http://IP-DO-COMPUTADOR:8123`.

---

## Publicar no GitHub Pages

### Opção A — repositório só com o cardápio (recomendado)

1. Crie um repositório no GitHub (ex.: `cardapio-lucia`).
2. Envie **o conteúdo da pasta `digital/`** para a raiz do repositório, de modo que `index.html` fique na raiz:

   ```bash
   cd digital
   git init
   git add .
   git commit -m "Cardápio digital do Carrinho da Lúcia"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/cardapio-lucia.git
   git push -u origin main
   ```

3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
5. Selecione **Branch: `main`** e **pasta: `/ (root)`** e clique em **Save**.
6. Em 1–2 minutos o cardápio estará em:

   ```
   https://SEU-USUARIO.github.io/cardapio-lucia/
   ```

### Opção B — mantendo a pasta `digital/` no repositório

Se preferir enviar o projeto inteiro (com a pasta `digital/`), publique a branch `main` em `/ (root)` e o endereço será:

```
https://SEU-USUARIO.github.io/SEU-REPOSITORIO/digital/
```

Os caminhos relativos continuam funcionando normalmente.

### Depois de publicar: link absoluto para a imagem de compartilhamento

O `index.html` traz `og:image` e `twitter:image` como `assets/og-image.png`. Para que o WhatsApp e as redes sociais exibam a prévia, troque essas duas ocorrências pela URL completa já publicada:

```html
<meta property="og:image" content="https://SEU-USUARIO.github.io/cardapio-lucia/assets/og-image.png">
<meta name="twitter:image" content="https://SEU-USUARIO.github.io/cardapio-lucia/assets/og-image.png">
```

### QR Code

Gere um QR Code apontando para a URL publicada (qualquer gerador serve; use nível de correção médio/alto). Antes de imprimir, teste a leitura com o celular e confira se a página abre com todas as categorias e imagens.

---

## Como atualizar o cardápio

Tudo o que é exibido vem de `js/menu-data.js` (`window.MENU_DATA`). Você não precisa mexer em HTML, CSS ou em `script.js` para mudar produtos, sabores ou valores.

Exemplo de categoria:

```js
{
  id: "pasteis",                 // usado como âncora do link (#pasteis) — não repetir
  nome: "Pastéis",               // título exibido no cartão
  nomeCurto: "Pastéis",          // texto do menu lateral / chips no celular
  icone: "pastel",               // fish | basket | fries | pastel | hotdog | cup | cocktail | juice | shot
  itens: [
    { nome: "Queijo", precos: ["20,00"] },
    { nome: "Camarão", precos: ["180,00", "200,00"] }   // dois valores aparecem lado a lado
  ]
}
```

Campos e regras:

- **`precos`**: lista com um ou dois valores, em texto, no formato brasileiro (`"20,00"`). O símbolo `R$` é adicionado automaticamente. Para dois valores, a ordem é exatamente a que deve aparecer na tela.
- **`sabores`** (opcional, no nível da categoria): lista de sabores exibida em etiquetas abaixo dos itens (usado em Batidas e Sucos).
- **`ampla: true`**: cartão largo com itens em duas colunas no desktop (usado em Frutos do Mar, Bebidas e Doses).
- **`layout: "destaque"`**: cartão do Combo, que usa **`composicao`** (itens inclusos) e **`precos`** no nível da categoria.
- Para **adicionar uma categoria**, copie um bloco inteiro, ajuste `id`, `nome`, `nomeCurto`, `icone` e `itens`. A ordem no arquivo é a ordem exibida no cardápio e na navegação. Ícones disponíveis: `fish`, `basket`, `fries`, `pastel`, `hotdog`, `cup`, `cocktail`, `juice`, `shot`.
- Para **remover**, apague o bloco correspondente. Cuidado apenas para não deixar vírgula sobrando entre blocos.

Depois de editar, recarregue a página (Ctrl+F5) e confira alguns itens no celular e no computador.

---

## Personalização visual

- **Cores e fontes:** variáveis no início de `css/style.css` (`:root`), como `--azul-800`, `--vermelho`, `--laranja`, `--amarelo`.
- **Logo:** desenhado em vetor no próprio `index.html`, dentro do sprite SVG (`<g id="logo-lucia">`). O mesmo desenho é reutilizado no cabeçalho e serviu de base para o favicon, o ícone de toque e a imagem de compartilhamento (arquivos estáticos em `assets/`; se trocar o logo, gere novamente esses arquivos).
- **Textos institucionais do rodapé** (formas de pagamento e aviso de idade) ficam no `index.html`, na seção `<footer class="footer">`.
- O rodapé traz ainda as frases “Voltem Sempre!” e “Aceitamos cartões”, as bandeiras Visa, Mastercard e Elo e o aviso “Não vendemos bebidas alcoólicas para menores de 18 anos.”.

---

## Detalhes técnicos

- **Sem dependências externas em tempo de execução:** fontes são servidas do próprio site (`assets/fonts/`), e o logo/ícones são SVG inline — a página funciona offline e não faz requisições a terceiros.
- **Mobile-first:** navegação por chips fixos no topo até 1023 px; a partir de 1024 px, menu lateral fixo e grade de dois cartões por linha.
- **Acessibilidade:** estrutura semântica (`header`, `nav`, `main`, `footer`), link “Ir para o cardápio”, foco visível, contraste adequado e respeito a `prefers-reduced-motion` (rolagem instantânea para quem reduz animações).
- **Impressão:** há uma folha de estilo para impressão em `css/style.css`.
- **Fontes:** Baloo 2, Plus Jakarta Sans e Pacifico, distribuídas sob a SIL Open Font License (arquivos `.woff2` em `assets/fonts/`).
