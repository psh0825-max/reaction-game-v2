import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function GlassCard({ children, className, onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl',
        'transition-all duration-200',
        onClick && 'cursor-pointer hover:bg-white/10 hover:border-white/20 active:scale-[0.98]',
        className
      )}
    >
      {children}
    </div>
  );
}
