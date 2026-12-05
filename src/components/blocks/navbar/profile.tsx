import Image from 'next/image';
import Link from 'next/link';
import { PAGES } from '@/data/pages';
import { AVATAR, SITE } from '@/data/site';

// Avatar, name and role, at the start of the navbar. Links home. The name is
// the link's text, so the avatar's alt stays empty. The avatar starts on
// the column's edge, in line with the nav links and the text below.
export function Profile() {
  return (
    <Link href={PAGES.home.path} className="-m-1 flex w-fit items-center gap-3 rounded-xl p-1">
      <Image
        src={AVATAR}
        alt=""
        width={36}
        height={36}
        preload
        className="size-9 rounded-tile object-cover outline -outline-offset-1 outline-image-outline"
      />
      <div className="flex flex-col">
        <p className="text-body-md font-medium whitespace-nowrap text-foreground-strong">
          {SITE.name}
        </p>
        <p className="text-caption text-foreground-subtle">{SITE.role}</p>
      </div>
    </Link>
  );
}
