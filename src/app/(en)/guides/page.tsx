/* /guides/ */
import { GuidesPage } from '@/components/pages/TextPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('guides', 'en');

export default function Page() {
  return <GuidesPage locale="en" />;
}
