/* /pl/miedzyczasy/ */
import { SplitsPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('splits', 'pl');

export default function Page() {
  return <SplitsPage locale="pl" />;
}
