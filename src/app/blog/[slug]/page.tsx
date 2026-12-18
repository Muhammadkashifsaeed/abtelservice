import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPostClient from './BlogPostClient';
import JsonLd from '@/components/JsonLd';
import { brand, getArticleSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';
import { getTechnicalArticle, technicalArticles } from '../technical-articles';

const posts = [
  {
    slug: 'the-roi-of-a-professional-website',
    image: '/uploads/web-main.webp',
    title: 'The ROI of a Professional Website',
    text: 'Why Your Business Can’t Afford to Settle',
    seoDescription: 'Discover why a professionally engineered website outperforms DIY templates with higher traffic, stronger conversions, and measurable long-term ROI.',
    body: `
      <h2>Why Your Business Can’t Afford to Settle</h2>
      <p>In today’s digital-first world, your website isn’t just an online brochure — it’s your 24/7 salesperson, brand ambassador, and conversion engine. Yet, too many businesses still rely on outdated, DIY solutions that cost them far more than they save.</p>
      <p>At Abtel Cloud Services, we build websites designed to attract, engage, and convert — giving you a measurable return on your investment.</p>

      <h2>Why ROI Matters in Web Design</h2>
      <p>Why ROI Matters in Web Design</p>
      <p>A professional website isn’t an expense — it’s an asset. When built strategically, it delivers a high ROI by:</p>
      <ul>
        <li>Driving more traffic through SEO-friendly design</li>
        <li>Capturing more leads with optimized funnels and forms</li>
        <li>Increasing sales with seamless navigation and persuasive CTAs</li>
        <li>Reducing churn through a better user experience and stronger branding</li>
      </ul>
      <p>Instead of guessing what might work, we engineer websites that perform — turning visitors into loyal customers.</p>

      <div class="text-image-pair">
        <div class="text-image-text">
          <h2>DIY vs. Professional Web Design: The Hidden Costs</h2>
          <table style="width:100%;border-collapse:collapse;margin:24px 0;">
            <thead>
              <tr style="text-align:left;border-bottom:2px solid #ddd;">
                <th style="padding:8px;">DIY Website</th>
                <th style="padding:8px;">Professional Website</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;">Limited templates</td><td style="padding:8px;">Fully customized design</td></tr>
              <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;">Poor SEO structure</td><td style="padding:8px;">Optimized for search engines</td></tr>
              <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;">Slow, cluttered layouts</td><td style="padding:8px;">Fast, responsive, mobile-first</td></tr>
              <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;">No conversion strategy</td><td style="padding:8px;">Funnels built for measurable ROI</td></tr>
              <tr style="border-bottom:1px solid #eee;"><td style="padding:8px;">High opportunity cost</td><td style="padding:8px;">Designed to generate revenue</td></tr>
            </tbody>
          </table>
          <p>That “cheap” DIY site? It can cost you thousands in lost leads, missed opportunities, and low conversions over time.</p>
        </div>
      </div>

      <div class="text-image-pair">
        <div class="text-image-text">
          <h2>Key Ways a Professional Website Pays for Itself</h2>
          <ol>
            <li><strong>More Traffic = More Leads</strong><br/>We build every site with search engine optimization (SEO) baked in from the start, helping your business rank higher and get discovered faster.</li>
            <li><strong>Better Conversions = Higher Revenue</strong><br/>Our conversion-focused designs make it easy for visitors to take action — whether that’s booking a call, requesting a quote, or making a purchase.</li>
            <li><strong>Scalability = Long-Term Savings</strong><br/>With our modular approach, your website grows with your business. You won’t need to rebuild from scratch every time you expand.</li>
          </ol>
        </div>
      </div>

      <h2>Abtel Cloud Services: Websites That Work While You Sleep</h2>
      <p>We don’t just create websites — we engineer growth engines. Our solutions integrate:</p>
      <ul>
        <li>High-performance design built for speed and usability</li>
        <li>Seamless lead capture and automated follow-ups</li>
        <li>Integrated marketing tools for email, SMS, and retargeting</li>
        <li>Analytics dashboards to track real ROI in real-time</li>
      </ul>
      <p>With us, your website doesn’t just look good — it works hard to grow your business.</p>

      <div class="text-image-pair">
        <div class="text-image-text">
          <h2>Ready to See Your ROI Multiply?</h2>
          <p>Don’t settle for a website that “just exists.” Let’s build you one that converts, scales, and pays for itself.</p>
          <p>At Abtel Cloud Services, we help small businesses build websites that don’t just look great but actually work hard—capturing leads, engaging customers, and fueling growth.</p>
          <p>Ready to upgrade your site? Schedule a call with us today and let’s build something that grows with your business.</p>
        </div>
      </div>
    `,
    author: 'Abner Hill',
    authorImage: '/uploads/ai-g1.webp',
    date: 'April 4, 2025',
  },
  {
    slug: 'why-diy-website-builders-cost-you-more-in-the-long-run',
    image: '/uploads/desktop-main.webp',
    title: 'Why DIY Website Builders Cost You More in the Long Run',
    text: 'For many small business owners, the appeal of DIY website builders is understandable — low upfront cost, drag-and-drop simplicity, and fast launch. But the hidden costs add up.',
    seoDescription: 'Learn the hidden costs of DIY website builders—from recurring fees and SEO limits to poor scalability—and why custom websites pay off faster.',
    body: `
      <h2>Why DIY Website Builders Cost You More in the Long Run</h2>
      <p>For many small business owners, the appeal of DIY website builders like Wix, Squarespace, or GoDaddy seems obvious: low monthly costs, quick setup, and no coding required. On the surface, it feels like a bargain—until you realize that bargain often comes with hidden costs that eat away at your time, growth, and profits.</p>
      <p>At Abtel Cloud Services, we’ve worked with countless clients who started on DIY platforms but outgrew them (or ran into limitations) sooner than they expected. Let’s break down why these “cheap” options often cost you more in the long run.</p>

      <h2>1. Hidden Monthly Costs Add Up</h2>
      <p>DIY platforms advertise affordable entry-level plans, but once you add the features you actually need—like e-commerce, booking tools, or marketing integrations—the cost can skyrocket. Before you know it, you’re paying $50–$150 a month for a site that still isn’t fully customized.</p>
      <p>Compare that to a professionally built site with one-time setup fees and affordable hosting, and you’ll quickly see the long-term savings.</p>

      <h2>2. Limited Design & Branding Flexibility</h2>
      <p>Your website should reflect your brand’s unique identity, not look like a template thousands of other businesses are using. DIY builders limit your design freedom, leaving you with a cookie-cutter site that fails to stand out.</p>
      <p>A professional site built by Abtel Cloud Services is tailored to your brand—from the fonts and colors to the layout and customer experience. That’s how you make a lasting impression.</p>

      <h2>3. SEO Limitations Hurt Your Visibility</h2>
      <p>DIY websites may get you online, but they often lack advanced SEO tools that help customers actually find you. Without custom meta tags, structured data, fast performance optimization, and content strategy, your site is buried under competitors who invested in professional SEO.</p>
      <p>Bottom line: If customers can’t find you, your “cheap” website is costing you sales.</p>

      <h2>4. Poor Scalability & Integrations</h2>
      <p>As your business grows, your website should grow with you. DIY platforms are notoriously restrictive when it comes to integrating with CRMs, advanced marketing automation, or custom workflows.</p>
      <p>That means when you’re ready to scale, you’ll need to rebuild your site from scratch—a costly and time-consuming process. With a custom build, scalability is built in from day one.</p>

      <h2>5. Your Time is Money</h2>
      <p>Sure, you could spend hours learning to design and manage your own site. But is that the best use of your time? Every minute you spend wrestling with templates and plugins is a minute you’re not closing deals, serving clients, or growing your business.</p>
      <p>When you partner with a professional, you gain back your time and peace of mind—knowing your website is working for you, not against you.</p>

      <p>DIY website builders might feel like a shortcut, but they often lead to frustration, lost revenue, and the need to rebuild later. Investing in a professional website upfront saves you money in the long run, while giving your business the performance, security, and scalability it deserves.</p>
      <p>At Abtel Cloud Services, we build websites designed to grow with you—not hold you back.</p>
      <p>Don’t settle for limitations. Schedule a call today and let’s create a website that’s built to last.</p>
    `,
    author: 'Abner Hill',
    authorImage: '/uploads/ai-g1.webp',
    date: 'February 7, 2025',
  },
  {
    slug: '5-things-every-small-business-website-needs-in-2025',
    image: '/uploads/app-main.webp',
    title: '5 Things Every Small Business Website Needs in 2025',
    text: 'The digital landscape is evolving faster than ever, and for small businesses, keeping up can feel overwhelming.',
    seoDescription: 'Five essentials for a small business website: fast mobile performance, secure browsing, clear lead paths, automation, and useful content.',
    body: `
      <h2>5 Things Every Small Business Website Needs in 2025</h2>
      <p>The digital landscape is evolving faster than ever, and for small businesses, your website is no longer just a digital business card—it’s your storefront, salesperson, and customer support hub all rolled into one. In 2025, the bar is higher, and customers expect more than just a clean design. They want speed, trust, and a seamless experience. If your site isn’t delivering, you’re leaving opportunities (and revenue) on the table.</p>
      <p>Here are five things every small business website needs in 2025:</p>

      <h2>1. Lightning-Fast Performance & Mobile Optimization</h2>
      <p>Speed is non-negotiable. With Google prioritizing user experience in search rankings, a slow-loading site can cost you both traffic and credibility. Mobile devices now account for over 60% of web traffic, so a mobile-friendly, responsive design is essential.</p>
      <p><strong>Tip:</strong> Use lightweight themes, optimized images, and content delivery networks (CDNs) to ensure your site loads in under 3 seconds across all devices.</p>

      <h2>2. Strong Security & Trust Signals</h2>
      <p>Online security is a top concern for customers in 2025. A secure site doesn’t just protect your data—it protects your reputation.</p>
      <p>SSL certificates (https://) are standard.</p>
      <p>Visible trust badges and compliance with privacy laws (like GDPR/CCPA) are expected.</p>
      <p>Two-factor authentication for admin access helps safeguard your backend.</p>
      <p><strong>Bonus:</strong> Display reviews, testimonials, and case studies to strengthen trust with new visitors.</p>

      <h2>3. Seamless Lead Capture & Conversion Paths</h2>
      <p>Every visitor is a potential customer, but only if you give them a clear path to connect with you.</p>
      <p>Lead forms should be simple and mobile-friendly.</p>
      <p>Live chat or AI chatbots can capture leads instantly.</p>
      <p>Call-to-action (CTA) buttons should stand out and guide visitors toward scheduling a call, requesting a quote, or downloading a free resource.</p>
      <p>Think of your website as a sales funnel—each page should nudge visitors closer to becoming a customer.</p>

      <h2>4. Integrated Marketing & Automation Tools</h2>
      <p>Your website should work hand-in-hand with your marketing. In 2025, small businesses are thriving by automating the boring stuff:</p>
      <ul>
        <li>Email capture directly linked to CRM software.</li>
        <li>Retargeting pixels (Facebook, Google) to re-engage site visitors.</li>
        <li>Analytics dashboards to track visitor behavior and conversions.</li>
      </ul>
      <p>When your site talks to your CRM, email platform, and ad campaigns, you’ll spend less time chasing leads and more time closing deals.</p>

      <h2>5. Authentic, High-Quality Content</h2>
      <p>Customers want to know who they’re doing business with. Your website should showcase your expertise and personality through:</p>
      <ul>
        <li>A clear About Us page with your story.</li>
        <li>A blog (like this one) sharing tips, insights, and industry updates.</li>
        <li>Videos and customer success stories that highlight your value.</li>
      </ul>
      <p>In 2025, trust is earned through transparency and helpfulness. Content that educates, inspires, and answers real questions will always win.</p>

      <p>Your business deserves more than a cookie-cutter website—it deserves a digital platform that actually brings in customers. At Abtel Cloud Services, we take the guesswork out of web design and marketing by creating sites that are fast, secure, and built to convert. Don’t let another month slip by with a site that isn’t working for you—schedule a call with our team today and let’s map out a strategy to turn your website into your biggest growth engine.</p>

      <h2>Call-to-Action</h2>
      <p>Your website isn’t just a checkbox—it’s the foundation of your digital presence. By prioritizing speed, security, conversions, automation, and authentic content, you’ll stand out in 2025’s competitive marketplace.</p>
      <p>At Abtel Cloud Services, we help small businesses build websites that don’t just look great but actually work hard—capturing leads, engaging customers, and fueling growth.</p>
      <p>Ready to upgrade your site? Schedule a call with us today and let’s build something that grows with your business.</p>
    `,
    author: 'Abner Hill',
    authorImage: '/uploads/ai-g1.webp',
    date: 'January 3, 2025',
  },
];

export function generateStaticParams() {
  return [...posts.map((p) => ({ slug: p.slug })), ...technicalArticles.map((article) => ({ slug: article.slug }))];
}

type BlogRouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: BlogRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const technicalArticle = getTechnicalArticle(slug);
  if (technicalArticle) {
    return {
      ...getPageSocialMetadata({
        title: technicalArticle.metaTitle,
        description: technicalArticle.metaDescription,
        pathname: `/blog/${slug}`,
        type: 'article',
        image: '/og/blog.jpg',
      }),
      keywords: [technicalArticle.category, technicalArticle.title, 'data center infrastructure', 'DevOps', 'operational readiness'],
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    };
  }
  if (!post) return { title: 'Blog Post Not Found' };

  const description = post.seoDescription || post.text;
  const publishedTime = new Date(post.date).toISOString();
  const title = `${post.title} | ${brand}`;

  return {
    ...getPageSocialMetadata({
      title,
      description,
      pathname: `/blog/${slug}`,
      type: 'article',
      image: post.image,
      keywords: [post.title, 'ACS insights', 'data center infrastructure', 'DevOps'],
      authors: [post.author],
      publishedTime,
    }),
    // Preserve prior editorial URLs without indexing outdated agency-focused copy.
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export default async function BlogPost({ params }: BlogRouteProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const technicalArticle = getTechnicalArticle(slug);
  if (!post && !technicalArticle) notFound();
  const pageUrl = getCanonicalUrl(`/blog/${slug}`);

  if (technicalArticle) {
    return (
      <>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: technicalArticle.title,
          description: technicalArticle.metaDescription,
          articleSection: technicalArticle.category,
          mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
          publisher: { '@type': 'Organization', name: 'Abtel Cloud Services', url: getSiteUrl() },
        }} />
        <JsonLd data={getBreadcrumbSchema([
          { name: 'Home', url: getSiteUrl() },
          { name: 'Insights', url: getCanonicalUrl('/blog') },
          { name: technicalArticle.title, url: pageUrl },
        ])} />
        <BlogPostClient post={technicalArticle} />
      </>
    );
  }

  if (!post) notFound();
  const datePublished = new Date(post.date).toISOString();

  return (
    <>
      <JsonLd data={getArticleSchema({
        title: post.title,
        description: post.seoDescription || post.text,
        url: pageUrl,
        image: post.image,
        authorName: post.author,
        datePublished,
        publisher: 'Abtel Cloud Services',
      })} />
      <JsonLd data={getBreadcrumbSchema([
        { name: 'Home', url: getSiteUrl() },
        { name: 'Insights', url: getCanonicalUrl('/blog') },
        { name: post.title, url: pageUrl },
      ])} />
      <BlogPostClient post={post} />
    </>
  );
}
