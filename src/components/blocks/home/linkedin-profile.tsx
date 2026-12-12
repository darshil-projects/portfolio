import { ProfileAction } from '@/components/blocks/home/profile-action';
import { ProfileCard, ProfileStats } from '@/components/blocks/home/profile-card';
import { PROFILES, SITE, SOCIAL } from '@/data/site';

// My LinkedIn profile, for the hover preview on home.
export function LinkedInProfile() {
  const { cover, headline, followers, connections } = PROFILES.linkedin;
  return (
    <ProfileCard
      cover={cover}
      footer={
        <ProfileStats
          stats={[
            { label: 'Followers', value: followers },
            { label: 'Connections', value: connections },
          ]}
        />
      }
    >
      <p className="mt-1.5 text-caption text-pretty text-foreground-muted">{headline}</p>
      <p className="mt-1.5 text-caption text-foreground-subtle">{SITE.location}</p>
      <div className="mt-4 flex gap-2">
        <ProfileAction href={SOCIAL.linkedin} site="LinkedIn" className="flex-1">
          Connect
        </ProfileAction>
        <ProfileAction
          href={SOCIAL.linkedin}
          site="LinkedIn"
          variant="secondary"
          className="flex-1"
        >
          Message
        </ProfileAction>
      </div>
    </ProfileCard>
  );
}
