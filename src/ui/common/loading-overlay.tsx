import { Logo } from '@/ui/common/logo';
import { cn } from '@/lib/utils/common';

export function LoadingOverlay({
  show,
  className,
}: {
  show: boolean;
  className?: string;
}) {
  return show ? (
    <div
      role="status"
      className={cn('absolute inset-0 z-50 flex bg-background/70', className)}
    >
      <div className="m-auto text-xl font-bold text-foreground">
        <h3 className="mb-4">Loading</h3>
        <Logo animate className="mx-auto h-16" />
      </div>
    </div>
  ) : null;
}
