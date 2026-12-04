# 9 Digital Solutions: frontend only

The React website on its own. It needs no server, database or `.env`.

- Try it: `npm install`, then `npm run dev`
- Build it: `npm run build`. The finished website is in `dist`.

## Put it on Hostinger

Use one of these:

- **Deploy from a zip:** framework Vite, Node 22, build command `npm run build`, output directory `dist`. There is no entry file.
- **File Manager:** run the build, then upload everything inside `dist` (including `.htaccess`) to `public_html`.

## Change the content

- Text, services, projects and news: `src/data/site.json`
- Full article text: `src/data/articles.json`
- Images: `public/uploads`

Build and upload again after a change. This version has no admin panel, and the contact form opens the visitor's email app.
