import React from 'react';
import { Metadata } from 'next';
import BreadCumb from '../../../Components/Common/BreadCumb';
import ShowfoxCaseStudy from '../../../Components/BlogDetails/ShowfoxCaseStudy';
import { getMetadata } from '@/lib/jsonDatabase';
import { convertToNextJsMetadata } from '@/lib/fileSeoUtils';

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getMetadata('/blog/building-showfox-movie-tv-guide');
  if (metadata) {
    return convertToNextJsMetadata(metadata);
  }
  // Fallback metadata if not found in JSON
  return {
    title: 'How We Built ShowFox: A Next.js Movie & TV Guide (Case Study) | AT Tech Global',
    description:
      'First-hand case study: how AT Tech Global designed and built ShowFox, a Next.js movie & TV guide with genre hubs, an editorial journal, and search. Architecture, SEO setup & lessons.',
    keywords:
      'showfox, movie guide website, tv show guide, next.js case study, content website development, entertainment website development',
    openGraph: {
      title: 'How We Built ShowFox: A Next.js Movie & TV Guide (Case Study)',
      description:
        'Architecture, SEO setup, and lessons from building our own sister project — a fast, search-friendly movie & TV discovery site.',
      type: 'article',
      locale: 'en_US',
      images: ['https://www.attechglobal.com/assets/img/casestudy_1.jpg'],
    },
    alternates: {
      canonical: '/blog/building-showfox-movie-tv-guide',
    },
  };
}

const page = () => {
  return (
    <div>
      <BreadCumb
        bgimg="https://placeholdr.ai/3a3299b3-c1ed-414a-a934-5f005dfbf29a/1024/412"
        Title="How We Built ShowFox"
      ></BreadCumb>
      <ShowfoxCaseStudy></ShowfoxCaseStudy>
    </div>
  );
};

export default page;
