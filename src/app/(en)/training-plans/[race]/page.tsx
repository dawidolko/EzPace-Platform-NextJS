/* One example plan per distance. */
import type { Metadata } from 'next';
import { RacePage } from '@/components/pages/TextPages';
import { RACE_IDS } from '@/lib/race';
import { slugOf } from '@/lib/routes';
import { metadataOf } from '@/lib/seo';

type Props = { params: Promise<{ race: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  RACE_IDS.map((race) => ({ race: slugOf(`plans-${race}`, 'en') }));
const find = async ({ params }: Props) => {
  const slug = (await params).race;
  return RACE_IDS.find((race) => slugOf(`plans-${race}`, 'en') === slug)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return metadataOf(`plans-${await find(props)}`, 'en');
}

export default async function Page(props: Props) {
  return <RacePage locale="en" race={await find(props)} />;
}
