# Prerendering Script

This script generates static HTML files for all routes in the application to improve SEO and social media sharing.

## How It Works

The `prerender.js` script:
1. Reads the base `dist/index.html` file after Vite builds the app
2. For each route, injects the appropriate:
   - `<title>` tag with page-specific title
   - `<meta name="description">` tag with page-specific description
3. Creates a directory structure matching the routes (e.g., `/about/index.html`, `/gallery/index.html`)
4. Writes the modified HTML to each route's index.html

## Benefits

- **SEO**: Search engines can read page titles and descriptions directly from the HTML
- **Social Media**: WhatsApp, Facebook, Twitter, and other platforms can display rich previews with proper titles and descriptions
- **Performance**: Initial HTML contains meta tags before JavaScript loads
- **Vercel Compatibility**: Works seamlessly with Vercel's routing without requiring server-side rendering

## Usage

The script runs automatically during the build process:

```bash
bun run build
```

This executes: `vite build && node scripts/prerender.js`

## Adding New Routes

To add a new route for prerendering, edit `scripts/prerender.js` and add an entry to the `routes` array:

```javascript
{
  path: '/new-page',
  title: 'New Page | The Elephant Rose Foundation',
  description: 'Description for the new page that will appear in search results and social media.',
}
```

## Technical Details

- No external dependencies required (uses Node.js built-in modules)
- Lightweight and fast (completes in milliseconds)
- No browser automation or Puppeteer needed
- Works with Vercel's SPA routing via `vercel.json` configuration
