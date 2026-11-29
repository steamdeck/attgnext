import React from 'react';
import Link from 'next/link';

interface RelatedLink {
  href: string;
  title: string;
  desc: string;
}

const RelatedServices: React.FC<{ links: RelatedLink[]; heading?: string }> = ({ links, heading }) => (
  <section aria-label="Related services">
    <div className="cs_height_60 cs_height_lg_40"></div>
    <div className="container">
      <div className="cs_section_heading cs_style_1 text-center">
        <h2 className="cs_fs_32 mb-0">{heading || 'Related Services'}</h2>
        <p className="cs_section_heading_text mt-3 mb-0">
          Explore more ways AT Tech Global can grow your business
        </p>
      </div>
      <div className="cs_height_40 cs_height_lg_30"></div>
      <div className="row cs_row_gap_20 cs_gap_y_20">
        {links.map((l) => (
          <div className="col-lg-4 col-md-6" key={l.href}>
            <div className="cs_card cs_style_2 cs_radius_10 position-relative overflow-hidden h-100">
              <div className="cs_card_content">
                <h3 className="cs_card_title cs_fs_20 cs_semibold cs_mb_10">
                  <Link href={l.href}>{l.title}</Link>
                </h3>
                <p className="cs_card_subtitle cs_mb_10">{l.desc}</p>
                <Link href={l.href} aria-label={`Learn more about ${l.title}`}>Learn more &rarr;</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="cs_height_60 cs_height_lg_40"></div>
  </section>
);

export default RelatedServices;
