/* /race-time-predictor/ */
import { PredictorPage } from '@/components/pages/ToolPages';
import { metadataOf } from '@/lib/seo';

export const metadata = metadataOf('predictor', 'en');

export default function Page() {
  return <PredictorPage locale="en" />;
}
