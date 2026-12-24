/* Root of the Polish pages. */
import { Root } from '@/app/root';

export { viewport } from '@/app/root';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root locale="pl">{children}</Root>;
}
