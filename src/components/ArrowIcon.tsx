interface ArrowIconProps {
  className?: string;
}

/** Down-right arrow. Rotate it -90deg in CSS for an up-right "external link" arrow. */
export default function ArrowIcon({ className }: ArrowIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M37 19V37H19" />
      <path d="M11.5 11.5L37 37" />
    </svg>
  );
}
