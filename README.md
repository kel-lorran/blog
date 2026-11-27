# Blog

Blog pessoal em https://kel-lorran.github.io/blog/, feito com [Eleventy](https://www.11ty.dev/).
Cada push na `main` testa e publica pelo GitHub Actions.

## Escrever um post

1. Crie `src/posts/pt/AAAA-MM-DD-titulo-curto.md` (ou `src/posts/en/` para inglês).
2. No topo: `title`, `resumo` e `tags` com uma ou mais áreas: `software`, `obra`, `marcenaria`, `impressao-3d`.
3. Escreva em Markdown. O aviso de afiliado entra sozinho no topo do post.
4. Rode `npm run dev` para ver em http://localhost:8080/blog/ e `npm test` para checar build e links.
5. Faça commit e push; o site atualiza em uns 2 minutos.

## Produto com link de afiliado

```
{% produto "Nome do produto", "R$ 99,90", "2026-11-26", "LINK-DE-AFILIADO", "Mercado Livre" %}
```

- Nome e preço vão à mão, com a data em que você viu. Não ler dados das lojas.
- Mercado Livre: gere o link no app ou no painel de afiliado.
- Amazon: o link leva `tag=` com o seu ID de associado. A frase obrigatória já está no aviso do post e na página "sobre".
- Nunca troque um link que já tenha `matt_*`, `tracking_id`, `/sec/` ou `/social/`.

## Divulgação com utm

```
npm run link -- pt/primeiro-post linkedin
```

## Contador de visitas (GoatCounter)

Sem cookie. Depois de criar a conta em goatcounter.com, ponha o código do site em
`src/_data/site.json`, no campo `goatcounter` (ex.: `"kelvin"` para `kelvin.goatcounter.com`).
