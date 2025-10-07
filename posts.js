// Simple static posts. Add more entries to publish new posts.
// html field supports any HTML (safe because this is your own content).
const POSTS = [
  {
    slug: 'hello-world',
    title: 'Hello, World',
    html: `
      <p>Welcome to my minimal blog built with plain HTML, CSS, and JS.
      The layout follows a clean, card-based blueprint with a left index and a reader panel.</p>
      <h2>Why this stack?</h2>
      <ul>
        <li>No build tools required</li>
        <li>Instant deploys on GitHub Pages</li>
        <li>Easy to maintain</li>
      </ul>
    `
  },
  {
    slug: 'design-notes',
    title: 'Design Notes',
    html: `
      <p>The site ships with a dark/light theme toggle, sticky header, and responsive blog grid.
      Typography uses Inter and comfortable spacing for readability.</p>
      <pre><code>// Add a new post
POSTS.push({ slug: 'my-post', title: 'My Post', html: '<p>Content</p>' });
</code></pre>
    `
  }
];


