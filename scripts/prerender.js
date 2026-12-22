import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.resolve(__dirname, '../dist');
const indexPath = path.join(distPath, 'index.html');

// Read the base index.html
const baseHtml = fs.readFileSync(indexPath, 'utf-8');

// Routes to prerender with their meta information
const routes = [
  {
    path: '/',
    title: 'The Elephant Rose Foundation',
    description: 'Empowering communities in Zimbabwe through environmental education, sustainable agroforestry, and grassroots conservation. Join us in planting trees and protecting native ecosystems.',
  },
  {
    path: '/about',
    title: 'About Us | The Elephant Rose Foundation',
    description: 'Learn about The Elephant Rose Foundation\'s mission to inspire youth through Rosie\'s story, promoting love, forgiveness, and environmental awareness across Zimbabwe.',
  },
  {
    path: '/our-work',
    title: 'Our Work & Impact | The Elephant Rose Foundation',
    description: 'Transforming communities through sustainable conservation, environmental education, and grassroots action. Discover our rural borehole projects, tree plantations, and educational initiatives.',
  },
  {
    path: '/gallery',
    title: 'Gallery | The Elephant Rose Foundation',
    description: 'Explore our journey through images from outreach programs, filming sites, seminars, and community engagement across Zimbabwe.',
  },
  {
    path: '/support-us',
    title: 'Support Us | The Elephant Rose Foundation',
    description: 'Join us in empowering communities through environmental conservation. Learn how you can support our mission through donations and partnerships.',
  },
  {
    path: '/contact',
    title: 'Contact Us & Donate | The Elephant Rose Foundation',
    description: 'Get in touch with The Elephant Rose Foundation. Support our mission through donations or learn about other ways to get involved in environmental conservation.',
  },
];

// Function to inject meta tags into HTML
function injectMetaTags(html, route) {
  // Update title
  let result = html.replace(
    /<title>.*?<\/title>/,
    `<title>${route.title}</title>`
  );

  // Check if meta description exists, if not add it
  if (!result.includes('name="description"')) {
    result = result.replace(
      '</title>',
      `</title>\n    <meta name="description" content="${route.description}" />`
    );
  } else {
    result = result.replace(
      /<meta name="description" content="[^"]*"[^>]*>/,
      `<meta name="description" content="${route.description}" />`
    );
  }

  return result;
}

// Generate prerendered files
routes.forEach((route) => {
  const html = injectMetaTags(baseHtml, route);
  
  if (route.path === '/') {
    // Update the main index.html
    fs.writeFileSync(indexPath, html, 'utf-8');
    console.log(`✓ Updated: index.html`);
  } else {
    // Create directory for route
    const routePath = path.join(distPath, route.path);
    if (!fs.existsSync(routePath)) {
      fs.mkdirSync(routePath, { recursive: true });
    }
    
    // Write index.html for route
    const routeIndexPath = path.join(routePath, 'index.html');
    fs.writeFileSync(routeIndexPath, html, 'utf-8');
    console.log(`✓ Created: ${route.path}/index.html`);
  }
});

// Generate 404.html for proper 404 status codes
const notFoundRoute = {
  title: '404 - Page Not Found | The Elephant Rose Foundation',
  description: 'The page you are looking for could not be found. Return to our homepage to explore our environmental conservation work in Zimbabwe.',
};

const notFoundHtml = injectMetaTags(baseHtml, notFoundRoute);
const notFoundPath = path.join(distPath, '404.html');
fs.writeFileSync(notFoundPath, notFoundHtml, 'utf-8');
console.log('✓ Created: 404.html');

console.log('\n✓ Prerendering complete! All routes now have SEO-optimized HTML.');
