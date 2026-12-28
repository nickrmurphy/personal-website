const variantClasses = {
  // A filled cream pill, for the one link that matters most.
  primary: "bg-eb-primary border-eb-primary text-eb-primary-text hover:bg-white hover:border-white",
  // An outlined pill.
  secondary: "border-eb-border text-eb-text hover:bg-eb-green hover:border-eb-green",
};

// A 44px pill link with an icon and a label.
export function LinkBadge({
  children,
  href,
  label,
  variant,
}: {
  children: React.ReactNode;
  href: string;
  label: string;
  variant: keyof typeof variantClasses;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex h-11 items-center justify-center gap-2 px-5 rounded-pill border text-body leading-none font-semibold whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-200 ease-(--eb-ease-standard) active:scale-98 [&>svg]:size-4 [&>svg]:flex-none ${variantClasses[variant]}`}
    >
      {children}
    </a>
  );
}
