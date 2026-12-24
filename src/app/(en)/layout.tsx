/* Root of the English pages. */
import { Root } from '@/app/root';

export { viewport } from '@/app/root';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root locale="en">{children}</Root>;
}
