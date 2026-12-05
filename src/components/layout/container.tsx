// The site's frame: 56rem wide and centered on the page. Everything inside
// sits in one centered reading column (about 65 characters per line), so the
// text stays easy to read while the frame is wide. The bottom padding
// keeps the footer clear of the notch docked over it.
export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 pt-10 pb-28 sm:pt-14 sm:pb-32">
      <div className="mx-auto flex w-full max-w-prose flex-col gap-12">{children}</div>
    </div>
  );
}
