interface AppIconProps {
  className?: string;
}

/**
 * The Ketoplate mark: a white plate on leaf green with an avocado leaf over
 * its rim. The same drawing as the app icon and the app's BrandMark, on its
 * 112-unit grid.
 */
export default function AppIcon({ className = "w-8 h-8" }: AppIconProps) {
  return (
    <svg className={className} viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="112" height="112" rx="26" fill="#1E7A46" />
      <circle cx="56" cy="58" r="30" fill="#FFFFFF" />
      <circle cx="56" cy="58" r="20" fill="none" stroke="#DCEBCF" strokeWidth="3" />
      <path d="M62 40c10-9 22-7 24-6-1 9-9 18-22 16Z" fill="#B8D86B" />
    </svg>
  );
}
