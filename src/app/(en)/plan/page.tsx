/* /plan/ */
import { PlanPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('plan', 'en');

export default function Page() {
  return <PlanPage locale="en" />;
}
