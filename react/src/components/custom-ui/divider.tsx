import { cn } from 'cn';

function Divider({ text, className }: { text: string; className: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="h-px flex-1 bg-gray-300" />
      <span className={'text-[16px]'}>{text}</span>
      <div className="h-px flex-1 bg-gray-300" />
    </div>
  );
}

export default Divider;
