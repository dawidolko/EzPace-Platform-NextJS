/* /pl/o-projekcie/ */
import { AboutPage } from '@/components/pages/TextPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('about', 'pl');

export default function Page() {
  return <AboutPage locale="pl" />;
}
