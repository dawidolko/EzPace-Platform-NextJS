/* One guide per address. */
import type { Metadata } from 'next';
import { GuidePage } from '@/components/pages/TextPages';
import { GUIDES, slugOf } from '@/lib/routes';
import { metadataOf } from '@/lib/seo';

type Props = { params: Promise<{ guide: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((key) => ({ guide: slugOf(key, 'pl') }));
const find = async ({ params }: Props) => {
  const slug = (await params).guide;
  return GUIDES.find((key) => slugOf(key, 'pl') === slug)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return metadataOf(await find(props), 'pl');
}

export default async function Page(props: Props) {
  return <GuidePage locale="pl" guide={await find(props)} />;
}
