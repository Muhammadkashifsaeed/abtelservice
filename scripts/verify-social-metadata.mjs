import fs from 'node:fs/promises';
import path from 'node:path';

const outputDirectory = path.resolve('out');
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://abtelcloudservices.com').replace(/\/+$/, '');
const requiredKeys = [
  'og:title',
  'og:description',
  'og:url',
  'og:site_name',
  'og:type',
  'twitter:card',
  'twitter:title',
  'twitter:description',
];
const requiredFavicon = '/uploads/acs-favicon-32.png';

async function findHtmlFiles(directory) {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findHtmlFiles(fullPath));
    else if (entry.name.endsWith('.html')) files.push(fullPath);
  }
  return files;
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function readMetadata(head) {
  const metadata = new Map();
  const icons = new Set();
  const tags = head.match(/<(?:meta|link)\b[^>]*>/g) || [];
  for (const tag of tags) {
    const key = attribute(tag, 'property') || attribute(tag, 'name');
    const rel = attribute(tag, 'rel');
    if (key) {
      if (metadata.has(key)) throw new Error(`Duplicate ${key} tag`);
      metadata.set(key, attribute(tag, 'content'));
    } else if (rel === 'canonical') {
      if (metadata.has('canonical')) throw new Error('Duplicate canonical link');
      metadata.set('canonical', attribute(tag, 'href'));
    } else if (rel === 'icon' || rel === 'shortcut icon') {
      icons.add(attribute(tag, 'href'));
    }
  }
  return { metadata, icons };
}

const htmlFiles = await findHtmlFiles(outputDirectory);
const canonicalUrls = new Set();
const titles = new Set();
const descriptions = new Set();

for (const htmlFile of htmlFiles) {
  const pagePath = path.relative(outputDirectory, htmlFile);
  const html = await fs.readFile(htmlFile, 'utf8');
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  if (!head) throw new Error(`${pagePath} has no head element`);

  const { metadata, icons } = readMetadata(head);
  for (const key of requiredKeys) {
    if (!metadata.get(key)) throw new Error(`${pagePath} is missing ${key}`);
  }
  if ([...metadata.keys()].some((key) => key === 'og:image' || key.startsWith('og:image:') || key === 'twitter:image' || key.startsWith('twitter:image:'))) {
    throw new Error(`${pagePath} includes a social preview image`);
  }
  if (!icons.has(requiredFavicon)) throw new Error(`${pagePath} does not use the configured favicon`);

  const canonical = metadata.get('canonical');
  const ogUrl = metadata.get('og:url');
  const title = metadata.get('og:title');
  const description = metadata.get('og:description');
  if (!canonical || canonical !== ogUrl) throw new Error(`${pagePath} has a mismatched canonical and og:url`);
  if (!canonical.startsWith(siteUrl)) throw new Error(`${pagePath} has an unexpected canonical host`);
  if (metadata.get('og:site_name') !== 'Abtel Cloud Services') throw new Error(`${pagePath} has an unexpected site name`);
  if (metadata.get('twitter:title') !== title || metadata.get('twitter:description') !== description) {
    throw new Error(`${pagePath} has mismatched Twitter and Open Graph text`);
  }

  if (canonicalUrls.has(canonical)) throw new Error(`Duplicate canonical URL ${canonical}`);
  if (titles.has(title)) throw new Error(`Duplicate OG title ${title}`);
  if (descriptions.has(description)) throw new Error(`Duplicate OG description on ${canonical}`);
  canonicalUrls.add(canonical);
  titles.add(title);
  descriptions.add(description);
}

await fs.access(path.join(outputDirectory, requiredFavicon.slice(1)));
console.log(`Verified ${htmlFiles.length} exported pages with unique social metadata and the configured favicon, without preview image tags.`);
