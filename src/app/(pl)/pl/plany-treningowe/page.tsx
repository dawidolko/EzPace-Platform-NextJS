/* /pl/plany-treningowe/ */
import { PlansPage } from '@/components/pages/TextPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('plans', 'pl');

export default function Page() {
  return <PlansPage locale="pl" />;
}
