# Publishing a new article

1. Open `articles/en/_template.html`, copy all of it, and create `articles/en/article-your-topic.html`.
2. Replace `SLUG` (with `your-topic`), the title, summary, date line and article text.
3. For Somali, do the same with `articles/so/_template.html`, using the same file name.
   English only? Delete the language switch and the language note.
4. Open `js/articles-data.js`, copy one `{ ... }` block, paste it at the top, and edit it. Keep the comma after `}`.

The Articles page and the homepage update by themselves.
Affiliate links need `rel="sponsored nofollow noopener"`, and Amazon articles need the Associate statement.
5. Add the new page(s) to `sitemap.xml`, without `.html` in the address:
   `<url><loc>https://asadaani.com/articles/en/article-your-topic</loc></url>`
