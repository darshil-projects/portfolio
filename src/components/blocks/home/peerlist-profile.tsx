import { ProfileAction } from '@/components/blocks/home/profile-action';
import { ProfileCard, ProfileStats } from '@/components/blocks/home/profile-card';
import { PROFILES, SOCIAL } from '@/data/site';

// My Peerlist profile, for the hover preview on home.
export function PeerlistProfile() {
  const { cover, bio, skills, followers, joined } = PROFILES.peerlist;
  return (
    <ProfileCard
      cover={cover}
      action={
        <ProfileAction href={SOCIAL.peerlist} site="Peerlist">
          Follow
        </ProfileAction>
      }
      footer={
        <ProfileStats
          stats={[
            { label: 'Followers', value: followers },
            { label: 'Joined', value: joined },
          ]}
        />
      }
    >
      <p className="mt-3 text-caption text-pretty text-foreground-muted">{bio}</p>
      <ul aria-label="Skills" className="mt-3 flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md px-2 py-0.5 text-caption text-foreground-muted inset-ring inset-ring-border"
          >
            {skill}
          </li>
        ))}
      </ul>
    </ProfileCard>
  );
}
