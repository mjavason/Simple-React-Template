import { cn } from 'cn';
import Navbar from './nav/navbar';

export default function PageContainer({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      id="page-container"
      className={cn('bg-background-10 min-h-full max-w-screen', className)}
    >
      <Navbar />
      <div>{children}</div>
    </div>
  );
}

export function PageContainerNoNav({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      id="page-container"
      className={cn(
        'bg-background-10 relative flex w-full flex-col',
        className,
      )}
    >
      {children}
    </div>
  );
}
