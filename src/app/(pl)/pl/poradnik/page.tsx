/* /pl/poradnik/ */
import { GuidesPage } from '@/components/pages/TextPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('guides', 'pl');

export default function Page() {
  return <GuidesPage locale="pl" />;
}
