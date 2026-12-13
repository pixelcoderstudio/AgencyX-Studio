import React from 'react';

interface MarqueeProps {
  items: React.ReactNode[];
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  items,
  duration = 40,
  reverse = false,
  className = '',
  itemClassName = '',
}) => {
  const style = {
    '--marquee-duration': `${duration}s`,
    '--marquee-direction': reverse ? 'reverse' : 'normal',
  } as React.CSSProperties;

  const renderGroup = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, idx) => (
        <div key={idx} className={`shrink-0 ${itemClassName}`}>
          {item}
        </div>
      ))}
    </div>
  );

  return (
    <div className={`marquee overflow-hidden ${className}`} style={style}>
      <div className="marquee-track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
};
