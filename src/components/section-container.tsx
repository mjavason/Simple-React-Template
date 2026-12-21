import { cn } from 'cn';
import Divider from './custom-ui/divider';

export function SectionContainer({
  id,
  children,
  className = '',
  hasDivider = true,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  hasDivider?: boolean;
}) {
  return (
    <>
      {hasDivider && <Divider className="bg-secondary-60 my-8 sm:my-12" />}

      <section
        id={id}
        className={cn(
          'w-full px-4 md:px-8',
          !hasDivider && 'mt-20 sm:mt-12',
          className,
        )}
      >
        {children}
      </section>
    </>
  );
}

export function LeanSectionContainer({
  id,
  children,
  className = '',
  hasDivider = true,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  hasDivider?: boolean;
}) {
  return (
    <>
      {hasDivider && <Divider className="bg-secondary-60 my-8" />}

      <section
        id={id}
        className={cn(
          'w-full px-4 md:px-8',
          !hasDivider && 'mt-4',
          className,
        )}
      >
        {children}
      </section>
    </>
  );
}
