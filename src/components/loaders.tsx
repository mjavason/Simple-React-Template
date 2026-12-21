import { cn } from 'cn';

export const PageLoader = () => {
  return (
    <div id="initial-loader" aria-label="Loading" className="initial-loader">
      <div aria-hidden="true" className="initial-spinner"></div>
    </div>
  );
};

// Remember, text fontsize can also count as height.
// If a p tag is sized 16px you can size the skeleton to that same height and it'll match perfectly
export function SkeletonLoader({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const skeletonClass =
    'relative overflow-hidden bg-muted before:absolute before:inset-y-0 before:left-0 before:w-6/7 before:bg-gradient-to-r before:from-transparent before:via-primary-10 before:to-transparent before:animate-shimmer';

  return (
    <div
      className={cn(`${skeletonClass} h-full w-full`, className, { ...props })}
    />
  );
}
