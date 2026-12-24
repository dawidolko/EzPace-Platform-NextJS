/* The three tools: the plan builder, the race splits and the time predictor. */
import { Article, Faq, Sources } from '@/components/content/Article';
import { DemoNote, Shell } from '@/components/layout/Shell';
import { Planner } from '@/components/plan/Planner';
import { Predictor } from '@/components/tools/Predictor';
import { Splits } from '@/components/tools/Splits';
import { textsOf } from '@/content';
import { PLAN_FAQ, PREDICTOR_TEXT, SPLITS_TEXT } from '@/content/pages';
import type { Locale } from '@/lib/i18n';
import { pathOf } from '@/lib/routes';

function Head({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="wrap head head--tool">
      <h1>{title}</h1>
      <p>{lead}</p>
    </div>
  );
}

export function PlanPage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  return (
    <Shell locale={locale} page="plan" faq={PLAN_FAQ[locale]}>
      <Head title={t.plan.title} lead={t.plan.lead} />
      <div className="wrap">
        <Planner
          locale={locale}
          splitsHref={pathOf('splits', locale)}
          pacesHref={pathOf('guide-paces', locale)}
        />
      </div>
      <DemoNote locale={locale} />
      <div className="wrap narrow prose after-tool">
        <h2>{t.plan.howTitle}</h2>
        <dl className="how">
          {t.plan.how.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <Faq items={PLAN_FAQ[locale]} title={t.plan.faqTitle} />
      </div>
    </Shell>
  );
}

export function SplitsPage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const { body, faq } = SPLITS_TEXT[locale];
  return (
    <Shell locale={locale} page="splits" faq={faq}>
      <Head title={t.splits.title} lead={t.splits.lead} />
      <div className="wrap">
        <Splits locale={locale} />
      </div>
      <div className="wrap narrow prose after-tool">
        <Article blocks={body} locale={locale} />
        <Faq items={faq} title={t.common.questions} />
      </div>
    </Shell>
  );
}

export function PredictorPage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const { body, faq, sources } = PREDICTOR_TEXT[locale];
  return (
    <Shell locale={locale} page="predictor" faq={faq}>
      <Head title={t.predictor.title} lead={t.predictor.lead} />
      <div className="wrap">
        <Predictor locale={locale} planHref={pathOf('plan', locale)} />
      </div>
      <div className="wrap narrow prose after-tool">
        <Article blocks={body} locale={locale} />
        <Faq items={faq} title={t.common.questions} />
        <Sources items={sources} title={t.common.sources} />
      </div>
    </Shell>
  );
}
