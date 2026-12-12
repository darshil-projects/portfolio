import { ProfileAction } from '@/components/blocks/home/profile-action';
import { ProfileCard, ProfileStats } from '@/components/blocks/home/profile-card';
import { GITHUB_HANDLE, PROFILES, SOCIAL } from '@/data/site';
import { getContributions, getProfileStats } from '@/lib/github';

// My GitHub profile, for the hover preview on home. Bio and numbers come
// from GitHub once a day; a number it doesn't answer for drops out.
export async function GitHubProfile() {
  const [profile, contributions] = await Promise.all([getProfileStats(), getContributions()]);
  const { cover, bio } = PROFILES.github;

  const stats = [
    ...(profile
      ? [
          { label: 'Repos', value: profile.repos },
          { label: 'Stars', value: profile.stars },
        ]
      : []),
    ...(contributions ? [{ label: 'Contributions', value: contributions.total }] : []),
  ];

  return (
    <ProfileCard
      cover={cover}
      handle={GITHUB_HANDLE}
      action={
        <ProfileAction href={SOCIAL.github} site="GitHub">
          Follow
        </ProfileAction>
      }
      footer={stats.length > 0 && <ProfileStats stats={stats} />}
    >
      <p className="mt-3 text-caption text-pretty text-foreground-muted">{profile?.bio ?? bio}</p>
    </ProfileCard>
  );
}
