import React from 'react';
import { Metadata } from 'next';
import BreadCumb from '../../../Components/Common/BreadCumb';
import DigitalMarketingGurugramVsDelhi from '../../../Components/BlogDetails/DigitalMarketingGurugramVsDelhi';
import { getMetadata } from '@/lib/jsonDatabase';
import { convertToNextJsMetadata } from '@/lib/fileSeoUtils';

const ROUTE = '/blog/digital-marketing-agency-gurugram-vs-delhi';

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getMetadata(ROUTE);
  if (metadata) {
    return convertToNextJsMetadata(metadata);
  }
  // Fallback metadata if not found in JSON
  return {
    title: 'Digital Marketing Agency in Gurugram vs Delhi (2026): Honest Comparison | AT Tech Global',
    description:
      'A digital marketing agency in Gurugram (Palam Vihar) compared honestly with Delhi agencies on cost, seniority, local access and Dwarka coverage, with published retainer ranges and a hiring checklist.',
    keywords:
      'digital marketing agency gurugram, digital marketing agency palam vihar, digital marketing agency dwarka, best digital marketing agency gurgaon vs delhi, digital marketing agency cost gurugram',
    openGraph: {
      title: 'Digital Marketing Agency in Gurugram vs Delhi: Honest 2026 Comparison',
      type: 'article',
      locale: 'en_US',
      images: ['https://www.attechglobal.com/assets/img/og/og-gurugram-vs-delhi.jpg'],
    },
    alternates: {
      canonical: ROUTE,
    },
  };
}

const page = () => {
  return (
    <div>
      <BreadCumb
        bgimg="https://placeholdr.ai/3a3299b3-c1ed-414a-a934-5f005dfbf29a/1024/412"
        Title="Digital Marketing Agency Gurugram vs Delhi"
      ></BreadCumb>
      <DigitalMarketingGurugramVsDelhi></DigitalMarketingGurugramVsDelhi>
    </div>
  );
};

export default page;
