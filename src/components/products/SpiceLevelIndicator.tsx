import { Flame } from 'lucide-react';

interface SpiceLevelIndicatorProps {
  level: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const labels: Record<number, string> = {
  1: 'Mild',
  2: 'Medium',
  3: 'Hot',
  4: 'Very Hot',
  5: 'Extreme',
};

export function SpiceLevelIndicator({ level, size = 'md', showLabel = false }: SpiceLevelIndicatorProps) {
  const iconSize = size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
  
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Flame
            key={i}
            className={`${iconSize} transition-colors ${
              i < level
                ? 'text-secondary fill-secondary'
                : 'text-muted-foreground/30'
            }`}
          />
        ))}
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-muted-foreground">
          {labels[level] || 'Unknown'}
        </span>
      )}
    </div>
  );
}
