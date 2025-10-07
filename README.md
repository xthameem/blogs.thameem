## Portfolio + Blog (Static)

Location: `projects/portfolio/`

### Develop locally

Open `projects/portfolio/index.html` in a browser, then navigate to the Blog.

### Add a post

Edit `projects/portfolio/posts.js` and append a new object to `POSTS`:

```js
POSTS.push({
  slug: 'my-new-post',
  title: 'My New Post',
  html: '<p>Write HTML content here</p>'
});
```

### GitHub Pages deploy (works on GitHub Student/Pro)

1. Commit and push this repository to GitHub.
2. In GitHub, open Settings → Pages.
3. Source: choose `Deploy from a branch`.
4. Branch: `main` (or your default) and folder `/ (root)`.
5. Save. The site will be available at the Pages URL.

If you prefer publishing only the site folder, move contents of `projects/portfolio/` to a `docs/` folder at the repo root, then set Pages to deploy from `docs/`.


