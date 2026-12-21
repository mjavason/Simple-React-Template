import { cn } from 'cn';

type DividerProps = {
  text?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
};

/*
bg controls its color
*/
function Divider({
  text,
  orientation = 'horizontal',
  className,
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal';

  return (
    <div
      className={cn(
        'flex items-center',
        isHorizontal ? 'flex-row gap-3' : 'flex-col gap-3',
      )}
    >
      <div className={cn('bg-secondary-base h-px w-full', className)} />
      {text && <span className="text-[16px]">{text}</span>}
      {text && (
        <div className={cn('bg-secondary-base h-px w-full', className)} />
      )}
    </div>
  );
}

export default Divider;
