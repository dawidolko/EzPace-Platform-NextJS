/* /pl/kreator-planu/ */
import { PlanPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('plan', 'pl');

export default function Page() {
  return <PlanPage locale="pl" />;
}
