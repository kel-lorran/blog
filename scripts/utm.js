// Gera o link de divulgação de um post, com utm por canal.
// Uso: npm run link -- pt/primeiro-post linkedin
const [caminho, canal] = process.argv.slice(2);
if (!caminho || !canal) {
  console.log("Uso: npm run link -- <caminho do post, ex.: pt/primeiro-post> <canal: linkedin, instagram, whatsapp...>");
  process.exit(1);
}
const url = new URL(`https://kel-lorran.github.io/blog/${caminho.replace(/^\/|\/$/g, "")}/`);
url.searchParams.set("utm_source", canal);
url.searchParams.set("utm_medium", "social");
url.searchParams.set("utm_campaign", caminho.split("/").pop());
console.log(url.toString());
