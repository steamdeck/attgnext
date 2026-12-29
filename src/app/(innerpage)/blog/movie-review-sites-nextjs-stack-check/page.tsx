import React from 'react';
import { Metadata } from 'next';
import BreadCumb from '../../../Components/Common/BreadCumb';
import NextjsStackCheck from '../../../Components/BlogDetails/NextjsStackCheck';
import { getMetadata } from '@/lib/jsonDatabase';
import { convertToNextJsMetadata } from '@/lib/fileSeoUtils';

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getMetadata('/blog/movie-review-sites-nextjs-stack-check');
  if (metadata) {
    return convertToNextJsMetadata(metadata);
  }
  // Fallback metadata if not found in JSON
  return {
    title: 'What Stack Do Movie Sites Really Run? IMDb, Rotten Tomatoes & Co. Checked | AT Tech Global',
    description:
      'We checked IMDb, Rotten Tomatoes, Letterboxd, Metacritic, TMDB, JustWatch, Tudum & Plex for Next.js. Verified findings table, why giants skip frameworks, where Next.js wins.',
    keywords:
      'movie review websites next.js, imdb tech stack, rotten tomatoes tech stack, letterboxd tech stack, what stack do movie sites use, next.js examples',
    openGraph: {
      title: 'What Stack Do Movie Sites Really Run? (Verified Check)',
      type: 'article',
      locale: 'en_US',
      images: ['https://www.attechglobal.com/assets/img/og/og-movie-stack-check.jpg'],
    },
    alternates: {
      canonical: '/blog/movie-review-sites-nextjs-stack-check',
    },
  };
}

const page = () => {
  return (
    <div>
      <BreadCumb
        bgimg="https://placeholdr.ai/3a3299b3-c1ed-414a-a934-5f005dfbf29a/1024/412"
        Title="Movie Sites: Next.js Stack Check"
      ></BreadCumb>
      <NextjsStackCheck></NextjsStackCheck>
    </div>
  );
};

export default page;
