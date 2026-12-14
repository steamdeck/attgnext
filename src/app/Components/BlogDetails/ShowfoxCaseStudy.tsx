import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import SchemaOrg from '../Common/SchemaOrg';

const faqs = [
  {
    question: 'How long does it take to build a content-driven website like ShowFox?',
    answer:
      'A content-driven site like ShowFox — Next.js front end, genre/taxonomy browse pages, an editorial journal, and site search — typically takes 6 to 10 weeks to design, build, and launch, depending on how much content and how many page templates are needed at launch. Ongoing publishing and SEO compounding come after launch.'
  },
  {
    question: 'Why use Next.js for a movie and TV guide website?',
    answer:
      'Next.js gives content sites server-side rendering and static generation out of the box, so every guide and genre page loads fast and is fully readable by search-engine crawlers. That matters for discovery content, where most traffic arrives from Google and AI answer engines rather than direct visits.'
  },
  {
    question: 'How do genre and browse pages help a streaming guide rank?',
    answer:
      'Genre and browse pages group related titles into crawlable hubs — for example, all spy shows in one place — which builds topical authority for that theme. Each hub links down to individual guides and up to the homepage, so both users and crawlers can reach any title in a few clicks.'
  },
  {
    question: 'What does it cost to build a website like ShowFox in India?',
    answer:
      'A custom content website of this scope typically falls in the ₹1,50,000–₹3,00,000 range in India, depending on design customization, page templates, search integration, and launch content. Our website development cost guide for India breaks down every website type with timelines.'
  },
  {
    question: 'Who built ShowFox?',
    answer:
      'ShowFox was designed and built by AT Tech Global, a web development and digital marketing agency with offices in Gurugram, India and Leicester, UK. It is our own sister project, which means every decision on this page comes from first-hand experience, not theory.'
  }
];

const ShowfoxCaseStudy = () => {
    const blogPostingSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How We Built ShowFox: A Next.js Movie & TV Guide (Case Study)',
      description:
        'A first-hand case study from AT Tech Global on designing and building ShowFox — a Next.js movie and TV guide with genre browse pages, an editorial journal, and search. Architecture, SEO setup, and lessons learned.',
      image: 'https://www.attechglobal.com/assets/img/casestudy_1.jpg',
      author: { '@type': 'Organization', name: 'AT Tech Global', url: 'https://www.attechglobal.com' },
      publisher: {
        '@type': 'Organization',
        name: 'AT Tech Global',
        logo: { '@type': 'ImageObject', url: 'https://www.attechglobal.com/assets/img/logo-3.png' }
      },
      datePublished: '2026-12-14',
      dateModified: '2026-12-14',
      mainEntityOfPage: 'https://www.attechglobal.com/blog/building-showfox-movie-tv-guide'
    };

    return (
        <section>
        <SchemaOrg type="breadcrumb" data={{ items: [
          { name: 'Home', item: '/' },
          { name: 'Blog', item: '/blog' },
          { name: 'How We Built ShowFox', item: '/blog/building-showfox-movie-tv-guide' }
        ] }} />
        <SchemaOrg type="faq" data={{ faqs }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="row cs_row_gap_30 cs_gap_y_60">
            <aside className="col-xl-4 col-lg-5">
              <div className="cs_sidebar cs_style_1 cs_type_1">
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Search</h3>
                  <form action="#" className="cs_search cs_white_bg position-relative">
                    <input type="text" placeholder="Search here" />
                    <button className="cs_search_button cs_center cs_blue_bg cs_white_color">
                    <i className="bi bi-search"></i></button>
                  </form>
                </div>
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Categories</h3>
                  <ul className="cs_service_category_list cs_medium cs_mp_0">
                    <li><Link href="/service/web-development"><span>Web Development</span><span> (10)</span></Link></li>
                    <li><Link href="/service/ecommerce-development"><span>eCommerce Development</span><span> (6)</span></Link></li>
                    <li><Link href="/service/digital-marketing"><span>Digital Marketing</span><span> (12)</span></Link></li>
                    <li><Link href="/service/seo"><span>SEO Services</span><span> (8)</span></Link></li>
                    <li><Link href="/service/mobile-application"><span>Mobile Apps</span><span> (5)</span></Link></li>
                  </ul>
                </div>
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Recent Posts</h3>
                  <div className="cs_recent_post_wrapper">
                    <div className="cs_recent_post">
                      <Link className="cs_recent_post_thumb cs_radius_10" href="/blog/website-development-cost-india-2026" aria-label="Website development cost in India">
                      <Image src="/assets/img/card_1.jpg" alt="Website development cost in India" width={80} height={80}   />
                      </Link>
                      <div className="cs_recent_post_right">
                        <div className="cs_post_meta cs_fs_14 cs_blue_color cs_mb_9">
                          <i className="fa-solid fa-calendar-alt"></i>November 23, 2026
                        </div>
                        <h3 className="cs_fs_16 cs_bold mb-0">
                          <Link href="/blog/website-development-cost-india-2026" aria-label="Website development cost in India">Website Development Cost in India (2026)</Link>
                        </h3>
                      </div>
                    </div>
                    <div className="cs_recent_post">
                      <Link className="cs_recent_post_thumb cs_radius_10" href="/blog/custom-website-vs-wordpress" aria-label="Click to read post">
                      <Image src="/assets/img/card_2.jpg" alt="Custom website vs WordPress" width={80} height={80}   />
                      </Link>
                      <div className="cs_recent_post_right">
                        <div className="cs_post_meta cs_fs_14 cs_blue_color cs_mb_9">
                          <i className="fa-solid fa-calendar-alt"></i>November 25, 2026
                        </div>
                        <h3 className="cs_fs_16 cs_bold mb-0">
                          <Link href="/blog/custom-website-vs-wordpress" aria-label="Click to read post">Custom Website vs WordPress (2026)</Link>
                        </h3>
                      </div>
                    </div>
                    <div className="cs_recent_post">
                      <Link className="cs_recent_post_thumb cs_radius_10" href="/blog/digital-marketing-agency-in-gurugram" aria-label="Click to read post">
                      <Image src="/assets/img/post_6.jpg" alt="Digital Marketing Agency in Gurugram" width={80} height={80}   />
                      </Link>
                      <div className="cs_recent_post_right">
                        <div className="cs_post_meta cs_fs_14 cs_blue_color cs_mb_9">
                          <i className="fa-solid fa-calendar-alt"></i>29 Jan, 2026
                        </div>
                        <h3 className="cs_fs_16 cs_bold mb-0">
                          <Link href="/blog/digital-marketing-agency-in-gurugram" aria-label="Click to read post">Digital Marketing Agency in Gurugram</Link>
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="cs_sidebar_widget cs_gray_bg_1 cs_radius_10 wow fadeInDown">
                  <div className="cs_sidebar_tags">
                    <h3 className="cs_sidebar_widget_title cs_fs_22 cs_mb_22">Tags</h3>
                    <div className="cs_tags_links cs_fs_14 cs_heading_color">
                      <Link href="/service/web-development" className="cs_tag_link cs_white_bg cs_radius_5">Web Development</Link>
                      <Link href="/service/seo" className="cs_tag_link cs_white_bg cs_radius_5">SEO</Link>
                      <Link href="/blog/website-development-cost-india-2026" className="cs_tag_link cs_white_bg cs_radius_5">Website Pricing</Link>
                      <Link href="/service/digital-marketing" className="cs_tag_link cs_white_bg cs_radius_5">Content Strategy</Link>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
            <div className="col-xl-8 col-lg-7">
              <article className="cs_post_details">
                <Image src="/assets/img/casestudy_1.jpg" alt="ShowFox case study — custom Next.js movie and TV guide website built by AT Tech Global" width={832} height={448}   />
                <div className="cs_post_meta_wrapper cs_mb_4">
                  <div className="cs_post_meta">
                    <span className="cs_blue_color"><i className="bi bi-calendar-check-fill"></i></span>
                    <span className="cs_heading_color">December 14, 2026 · Last updated: December 2026</span>
                  </div>
                  <div className="cs_post_meta">
                    <span className="cs_blue_color"><i className="bi bi-person-fill"></i></span>
                    <span className="cs_heading_color">AT Tech Global</span>
                  </div>
                  <div className="cs_post_meta">
                    <span className="cs_blue_color"><i className="bi bi-geo-alt-fill"></i></span>
                    <span className="cs_heading_color">Gurugram, India</span>
                  </div>
                </div>
                <h1>How We Built ShowFox: A Next.js Movie &amp; TV Guide (Case Study)</h1>

                <p className="lead">ShowFox is our own sister project — a movie and TV guide that helps viewers decide what to watch next, with genre browse pages and honest editorial guides. We designed and built it end to end at AT Tech Global, so this case study is first-hand: the architecture choices, the SEO setup, and what we learned. You can see the live result at <a href="https://showfox.site/" target="_blank" rel="noopener" title="ShowFox — movie and TV show guides">ShowFox (showfox.site)</a>.</p>

                <h2>The Brief: A Discovery Site for Movies and TV</h2>
                <p>The problem ShowFox solves is familiar to anyone who has scrolled a streaming app for twenty minutes and watched nothing: titles are scattered across services, and &ldquo;top 10&rdquo; rows all look the same. The brief was a fast, search-friendly guide organised the way viewers actually think — by genre and mood — backed by editorial picks rather than auto-generated lists. Our <Link href="/service/web-development">web development team</Link> owned design, build, and launch.</p>

                <h2>Architecture: Next.js, Genre Hubs, and an Editorial Journal</h2>
                <p>Three structural decisions shaped the build:</p>
                <ol>
                  <li><strong>Next.js for server-rendered content pages.</strong> Discovery content lives or dies on search traffic, so every guide and genre page renders as plain, crawlable HTML with proper titles and meta descriptions — no JavaScript required to read the content. This is the same stack reasoning behind our <Link href="/blog/custom-website-vs-wordpress">custom development vs. WordPress comparison</Link>: custom builds win when performance and structure matter.</li>
                  <li><strong>Genre hubs instead of a flat catalogue.</strong> Titles are grouped into themed browse pages (action, spy shows, Christmas movies) that act as topical hubs. Each hub links down to individual guides and across to related hubs, so users and crawlers reach any title in a few clicks — and each hub builds topical authority for its theme.</li>
                  <li><strong>A journal for editorial content.</strong> Viewing-order guides and seasonal picks (&ldquo;best Christmas movies,&rdquo; &ldquo;Slow Horses in order&rdquo;) publish as articles with author attribution, dates, and structured data. Original editorial is what separates the site from auto-generated catalogue pages, and it is what earns citations from both search engines and AI answer engines.</li>
                </ol>

                <h2>Search and Discovery: Helping Visitors (and Crawlers) Find Things</h2>
                <p>ShowFox ships with a prominent on-site search box backed by a dedicated search index, so visitors can jump straight to a title, genre, or guide. On the SEO side, the foundations are the unglamorous essentials done properly: a clean URL structure under <code>/blog</code> and <code>/browse</code>, an XML sitemap, Organization and WebSite structured data, and unique meta descriptions per page. None of this is exotic — it is the standard launch checklist from our <Link href="/service/seo">SEO services</Link> process — but content sites live or die on it. For budgets and timelines on comparable builds, see our <Link href="/blog/website-development-cost-india-2026">website development cost guide for India</Link>.</p>

                <h2>What We Learned Building Our Own Product</h2>
                <p>Building for ourselves taught us things client work rarely surfaces. First, editorial quality is the moat: pages with genuine viewing experience and specific picks outperform generic roundups, which is exactly what Google&apos;s helpful-content guidance rewards. Second, launch with fewer, better pages — a dozen strong guides beat a hundred thin catalogue entries, and thin pages drag down the whole site&apos;s quality signals. Third, date everything and keep it fresh: seasonal guides earn recurring traffic every year only if someone updates them, so we plan refresh cycles the way we plan <Link href="/website-maintenance">maintenance contracts</Link> for clients.</p>

                <h2>Could Your Business Use the Same Playbook?</h2>
                <p>The ShowFox pattern — fast custom front end, topical hub pages, an editorial journal, and disciplined on-page SEO — transfers directly to eCommerce catalogues, real-estate listings, course directories, and multi-location service businesses. If that sounds like your project, our <Link href="/contact">contact team</Link> responds with itemized estimates, and our <Link href="/pricing">pricing page</Link> shows typical ranges.</p>
                <p>Curious how the rest of the movie-site world builds? We verified it directly: see <Link href="/blog/movie-review-sites-nextjs-stack-check">what stack IMDb, Rotten Tomatoes and nine other movie sites really run</Link> — most of the giants don&apos;t use Next.js at all.</p>

                <blockquote>
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="40" fill="#3F66EF"/>
                    <path d="M50.5 27.5C46.2812 27.5 43 30.8594 43 35C43 39.2188 46.2812 42.5 50.5 42.5C52.375 42.5 54.0938 41.7969 55.5 40.625V42.5C55.5 46.6406 52.0625 50 48 50H46.75C46.0469 50 45.5 50.625 45.5 51.25C45.5 51.9531 46.0469 52.5 46.75 52.5H48C53.4688 52.5 58 48.0469 58 42.5V35C58 30.8594 54.6406 27.5 50.5 27.5ZM50.5 40C47.6875 40 45.5 37.8125 45.5 35C45.5 32.2656 47.6875 30 50.5 30C53.2344 30 55.5 32.2656 55.5 35C55.5 37.8125 53.2344 40 50.5 40ZM30.5 27.5C26.2812 27.5 23 30.8594 23 35C23 39.2188 26.2812 42.5 30.5 42.5C32.375 42.5 34.0938 41.7969 35.5 40.625V42.5C35.5 46.6406 32.0625 50 28 50H26.75C26.0469 50 25.5 50.625 25.5 51.25C25.5 51.9531 26.0469 52.5 26.75 52.5H28C33.4688 52.5 38 48.0469 38 42.5V35C38 30.8594 34.6406 27.5 30.5 27.5ZM30.5 40C27.6875 40 25.5 37.8125 25.5 35C25.5 32.2656 27.6875 30 30.5 30C33.2344 30 35.5 32.2656 35.5 35C35.5 37.8125 33.2344 40 30.5 40Z" fill="white"/>
                  </svg>
                  We built ShowFox for ourselves, so we can show you — not just tell you — how we work. Browse the live site, then judge our process by it.
                  <strong>AT Tech Global Team</strong>
                  <small>421+ projects · Gurugram &amp; Leicester</small>
                </blockquote>

                <h2>Frequently Asked Questions</h2>
                {faqs.map((faq) => (
                  <div key={faq.question} className="cs_faq_item cs_mb_22">
                    <h3 className="cs_fs_18 cs_semibold">{faq.question}</h3>
                    <p className="mb-0">{faq.answer}</p>
                  </div>
                ))}

                <div className="cs_post_tags wow fadeInUp">
                  <h3 className="cs_fs_16 cs_semibold mb-0">Tags</h3>
                  <div className="cs_tags_links cs_fs_14 cs_semibold cs_heading_color">
                    <Link href="/service/web-development" className="cs_tag_link cs_white_bg cs_radius_5">Web Development</Link>
                    <Link href="/service/seo" className="cs_tag_link cs_white_bg cs_radius_5">SEO</Link>
                    <Link href="/blog/website-development-cost-india-2026" className="cs_tag_link cs_white_bg cs_radius_5">Website Pricing</Link>
                  </div>
                </div>
              </article>
              <div className="cs_height_80 cs_height_lg_60"></div>
              <div className="cs_author_card cs_radius_15 wow fadeInDown">
                <div className="cs_author_thumbnail cs_radius_15">
                  <Image src="/assets/img/post_author.jpg" alt="AT Tech Global author" width={189} height={189}   />
                </div>
                <div className="cs_author_info">
                  <h3 className="cs_fs_24 cs_semibold cs_mb_2">AT Tech Global</h3>
                  <p className="cs_author_status cs_blue_color">Web Development Team, Gurugram</p>
                  <p className="cs_author_desc mb-0">Full-service web development, mobile app, and digital marketing agency with offices in Gurugram, India and Leicester, UK. 421+ projects delivered across web, eCommerce, CRM, ERP, and mobile apps — including our own sister project, ShowFox.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>
    );
};

export default ShowfoxCaseStudy;
