/* /training-plans/ */
import { PlansPage } from '@/components/pages/TextPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('plans', 'en');

export default function Page() {
  return <PlansPage locale="en" />;
}
