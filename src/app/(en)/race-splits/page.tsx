/* /race-splits/ */
import { SplitsPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('splits', 'en');

export default function Page() {
  return <SplitsPage locale="en" />;
}
