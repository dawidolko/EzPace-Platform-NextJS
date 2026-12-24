/* /pl/kalkulator-czasu/ */
import { PredictorPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('predictor', 'pl');

export default function Page() {
  return <PredictorPage locale="pl" />;
}
