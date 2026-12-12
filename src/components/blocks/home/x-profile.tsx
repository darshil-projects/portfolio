import { IconCalendarMonth, IconMapPin } from '@tabler/icons-react';
import { ProfileAction } from '@/components/blocks/home/profile-action';
import { ProfileCard } from '@/components/blocks/home/profile-card';
import { PROFILES, SITE, SOCIAL } from '@/data/site';

// My X profile, for the hover preview on home.
export function XProfile() {
  const { cover, bio, joined } = PROFILES.x;
  return (
    <ProfileCard
      cover={cover}
      handle={SOCIAL.xHandle}
      action={
        <ProfileAction href={SOCIAL.x} site="X">
          Follow
        </ProfileAction>
      }
    >
      <p className="mt-3 text-caption text-pretty text-foreground-muted">{bio}</p>
      <ul className="mt-3 flex flex-col gap-1 text-caption text-foreground-subtle">
        <li className="flex items-center gap-1.5">
          <IconMapPin size={14} stroke={1.5} aria-hidden />
          {SITE.location}
        </li>
        <li className="flex items-center gap-1.5">
          <IconCalendarMonth size={14} stroke={1.5} aria-hidden />
          Joined {joined}
        </li>
      </ul>
    </ProfileCard>
  );
}
