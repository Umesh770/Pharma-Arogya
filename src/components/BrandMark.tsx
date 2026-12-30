interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-6 w-6' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="6" fill="#0F5C43" />
      <path
        d="M14 7.5V20.5M7.5 14H20.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
