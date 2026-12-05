// The top of every page but home: the h1 and its one line, then anything
// the page adds under them (an intro, the open-source note). Its title is
// the notch's section name until the next section.
export function PageHeader({
  title,
  tagline,
  children,
}: {
  title: string;
  tagline: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header data-section={title} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-heading-sm font-medium">{title}</h1>
        <p className="text-body text-foreground-muted">{tagline}</p>
      </div>
      {children}
    </header>
  );
}
