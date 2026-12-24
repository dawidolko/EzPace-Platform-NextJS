/* /pl/ */
import { HomePage } from '@/components/pages/HomePage';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('home', 'pl');

export default function Page() {
  return <HomePage locale="pl" />;
}
