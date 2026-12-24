/* The 404 page. It cannot know the language, so it offers both. */
import type { Metadata } from 'next';
import { Root } from './root';
import { Logo } from '@/components/layout/Logo';
import { en } from '@/content/en';
import { pl } from '@/content/pl';
import { pathOf } from '@/lib/routes';

export { viewport } from './root';

export const metadata: Metadata = {
  title: 'Page not found | EzPace',
  description: 'This address does not exist on EzPace.',
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <Root locale="en">
      <main id="main-content" className="lost">
        <Logo />
        <h1>{en.common.notFound}</h1>
        <p>{en.common.notFoundText}</p>
        <a className="button button--main button--big" href={pathOf('home', 'en')}>
          {en.common.backHome}
        </a>
        <div lang="pl">
          <h2>{pl.common.notFound}</h2>
          <p>{pl.common.notFoundText}</p>
          <a className="button button--line button--big" href={pathOf('home', 'pl')}>
            {pl.common.backHome}
          </a>
        </div>
      </main>
    </Root>
  );
}
