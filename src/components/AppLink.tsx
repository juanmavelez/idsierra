import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import type { AppRoute } from '../types/site';
import { buildPath } from '../utils/router';

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  route: AppRoute;
  sectionId?: string;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  children: ReactNode;
}

/**
 * Semantic `<a href>` navigation link that keeps middle-click / Ctrl+click working
 * while routing normal left-clicks through the SPA history handler.
 */
export function AppLink({
  route,
  sectionId,
  onNavigate,
  onClick,
  children,
  ...rest
}: AppLinkProps) {
  const href = buildPath(route, sectionId);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(route, sectionId);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
