import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';

// Avatar, name and role, at the start of the navbar. Links home. The name is
// the link's text, so the avatar's alt stays empty.
export function Profile() {
  return (
    <Link href="/" className="-m-1 flex w-fit items-center gap-3 rounded-2xl p-1">
      <Image
        src="/images/avatar.jpg"
        alt=""
        width={44}
        height={44}
        preload
        className="size-11 rounded-xl object-cover outline -outline-offset-1 outline-image-outline"
      />
      <div className="flex flex-col gap-0.5">
        <p className="text-body font-medium whitespace-nowrap text-foreground-strong">
          {SITE.name}
        </p>
        <p className="text-body-sm text-foreground-subtle">{SITE.role}</p>
      </div>
    </Link>
  );
}
