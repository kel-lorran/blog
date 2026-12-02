import { HtmlBasePlugin } from "@11ty/eleventy";

// Áreas do blog: a chave é a tag usada no post; o valor é o nome exibido.
export const AREAS = {
  software: "Software",
  obra: "Obra",
  marcenaria: "Marcenaria",
  "impressao-3d": "Impressão 3D",
};

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/projetos/*.html");
  eleventyConfig.ignores.add("src/projetos/*.html");

  eleventyConfig.addGlobalData("areas", AREAS);

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/**/*.md").reverse()
  );

  eleventyConfig.addFilter("dataBR", (d) =>
    new Date(d).toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })
  );
  eleventyConfig.addFilter("dataISO", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("areaNome", (tag) => AREAS[tag]);
  eleventyConfig.addFilter("soAreas", (tags = []) => tags.filter((t) => t in AREAS));
  eleventyConfig.addFilter("daArea", (posts, area) => posts.filter((p) => (p.data.tags || []).includes(area)));

  // Caixa de produto: nome e preço escritos à mão, com a data em que o preço foi visto.
  // Uso: {% produto "Nome", "R$ 99,90", "2026-11-26", "https://link-de-afiliado", "Loja" %}
  eleventyConfig.addShortcode("produto", (nome, preco, data, link, loja = "Mercado Livre") => {
    const quando = new Date(data).toLocaleDateString("pt-BR", { timeZone: "UTC" });
    return `<aside class="produto"><strong>${nome}</strong><span>${preco} em ${quando}, no ${loja}. O preço muda.</span><a href="${link}" rel="sponsored nofollow noopener" target="_blank">Ver no ${loja}</a></aside>`;
  });
}

export const config = {
  dir: { input: "src", output: "_site" },
  pathPrefix: "/blog/",
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
