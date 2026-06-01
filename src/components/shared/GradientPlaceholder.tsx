import { getPalette } from '../../lib/utils';

interface GradientPlaceholderProps {
  seed: number;
  className?: string;
}

export default function GradientPlaceholder({ seed, className = '' }: GradientPlaceholderProps) {
  const [c1, c2] = getPalette(seed);
  const angle = (seed * 37) % 360;

  return (
    <div
      className={`artwork-image ${className}`}
      style={{
        background: `linear-gradient(${angle}deg, ${c1}, ${c2}, ${c1}dd)`,
        backgroundSize: '200% 200%',
      }}
      role="img"
      aria-label="AI-generated artwork placeholder"
    />
  );
}
