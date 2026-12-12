import Image from 'next/image';
import { AVATAR, SITE } from '@/data/site';

// The frame every social profile card shares: a 3:1 cover, my photo
// overlapping its lower edge, then name, the line under it and an optional
// button beside them. Each site's own details go in as children, and
// `footer` sits under a divider. Drawn inside a hover preview, which
// supplies the rounded corners and the shadow.
export function ProfileCard({
  cover,
  handle,
  action,
  footer,
  children,
}: {
  cover: string;
  /** "@name", for the sites that show one */
  handle?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="w-72 max-w-full bg-background-popover">
      <div className="relative aspect-[3/1] bg-background-hover">
        <Image src={cover} alt="" fill sizes="288px" quality={90} className="object-cover" />
        <Image
          src={AVATAR}
          alt=""
          width={64}
          height={64}
          quality={90}
          className="absolute -bottom-8 left-4 size-18 rounded-full border-4 border-background-popover bg-background-hover object-cover"
        />
      </div>

      <div className="px-5 pt-11 pb-5">
        <div className={`flex justify-between gap-3 ${handle ? 'items-start' : 'items-center'}`}>
          <div className="min-w-0">
            <p className="text-body-lg leading-tight font-semibold text-foreground-strong">
              {SITE.name}
            </p>
            {handle && <p className="text-caption text-foreground-subtle">{handle}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>

      {footer && <div className="border-t border-border-subtle px-5 py-3.5">{footer}</div>}
    </div>
  );
}

// A row of totals, number over label, spread across the card's foot.
export function ProfileStats({
  stats,
}: {
  stats: readonly { label: string; value: number | string }[];
}) {
  return (
    <dl className="flex justify-around gap-3 text-center">
      {stats.map(({ label, value }) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-caption text-foreground-subtle">{label}</dt>
          <dd className="text-body-sm font-semibold text-foreground-strong tabular-nums">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
