import { RoutesConst } from '@/common/constants/routes.constant';
import { AppLink } from '../app-link';

export default function DesktopNavbar() {
  return (
    <div className="mt-6 hidden w-full justify-end px-15 md:flex">
      <div className="flex justify-between gap-8">
        <div
          key={RoutesConst.POSTS}
          className="mb-2 flex items-center gap-3 rounded-lg p-3"
        >
          <NavLink to={RoutesConst.POSTS} text={'Posts'} />
          <NavLink to={RoutesConst.SANDBOX} text={'Sandbox'} />
        </div>
      </div>
    </div>
  );
}

function NavLink({ to, text }: { to: string; text: string }) {
  return (
    <AppLink to={to} prefetch="intent">
      {({ isActive }) => (
        <p
          className={`hover:text-primary-base text-[20px] leading-none font-medium ${
            isActive ? 'text-primary-base' : 'text-text-base'
          }`}
        >
          {text}
        </p>
      )}
    </AppLink>
  );
}
