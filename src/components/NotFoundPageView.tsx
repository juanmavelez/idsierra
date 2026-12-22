import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { buttonClass } from './Button';
import { PageHeader } from './PageHeader';

interface NotFoundPageViewProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function NotFoundPageView({ onNavigate }: NotFoundPageViewProps) {
  return (
    <PageHeader
      crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Página no encontrada' }]}
      onNavigate={onNavigate}
      title="No encontramos esta página"
      lead="Puede que el enlace esté desactualizado o que la dirección tenga un error. Desde aquí puedes volver al inicio o ver todos los servicios."
      actions={
        <>
          <AppLink
            route={{ page: 'home' }}
            onNavigate={onNavigate}
            className={buttonClass({ kind: 'primary' })}
          >
            Volver al inicio
          </AppLink>
          <AppLink
            route={{ page: 'services' }}
            onNavigate={onNavigate}
            className={buttonClass({ kind: 'outline' })}
          >
            Ver servicios
          </AppLink>
        </>
      }
      phoneLine
    />
  );
}
