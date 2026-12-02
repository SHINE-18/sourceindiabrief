export function BrandMark({ className, size = 42, variant = "dark" }: { className?: string; size?: number; variant?: "dark" | "paper" }) {
  const ink = variant === "paper" ? "#0f2b46" : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path d="M98 3H71c-3 0-5 1-8 3L17 33C12 36 11 40 11 45v7c0 5 2 8 7 11l17 10 11-6-25-14L98 3Z" fill={ink}/>
      <path d="M2 97h27c3 0 5-1 8-3l46-27c5-3 6-7 6-12v-7c0-5-2-8-7-11l-3-2-11 6 11 6L2 97Z" fill={ink}/>
      <path d="m49 32 20 11-20 12-20-12z" fill="#c8a052"/>
    </svg>
  );
}
