import { useLogout } from '@/api/auth/auth.api';
import { RoutesConst } from '@/common/constants/routes.constant';
import { AppLink } from '../app-link';
import { ButtonShad } from '../ui/button';

export default function DesktopNavbar() {
  const logout = useLogout();

  return (
    <div className="mt-6 hidden w-full justify-end px-15 md:flex">
      <div className="flex justify-between gap-8">
        <div
          key={RoutesConst.POSTS}
          className="mb-2 flex items-center gap-3 rounded-lg p-3"
        >
          <NavLink to={RoutesConst.POSTS} text={'Posts'} />
          <NavLink to={RoutesConst.SANDBOX_PRIVATE} text={'Sandbox'} />
          <ButtonShad
            variant={'destructive'}
            onClick={() => {
              logout();
            }}
            className="text-text-base cursor-pointer text-[20px] leading-none font-medium"
          >
            Logout
          </ButtonShad>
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
