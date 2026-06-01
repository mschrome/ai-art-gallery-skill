interface LetterAvatarProps {
  name: string;
  className?: string;
}

export default function LetterAvatar({ name, className = '' }: LetterAvatarProps) {
  const letter = name.replace('@', '').charAt(0).toUpperCase();

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-semibold text-xs shrink-0 ${className}`}
      style={{ width: 28, height: 28 }}
      aria-hidden="true"
    >
      {letter}
    </div>
  );
}
