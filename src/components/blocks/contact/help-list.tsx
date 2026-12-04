import { IconAppWindow, IconGitBranch, IconPictureInPicture } from '@tabler/icons-react';
import { HelpItem } from '@/components/blocks/contact/contact-row';

const HELP = [
  {
    icon: IconPictureInPicture,
    name: 'Design engineering and taste',
    description:
      'Component systems and interfaces that look intentional and hold up in production.',
  },
  {
    icon: IconGitBranch,
    name: 'AI tools, workflows, and processes',
    description: 'Agents, automations, and tools built into real workflows.',
  },
  {
    icon: IconAppWindow,
    name: 'SaaS and product development',
    description:
      'End-to-end product builds, from zero to something founders can sell and users trust.',
  },
] as const;

// Where I can help, on /contact: each area with its tile, name and one line.
export function HelpList() {
  return (
    <ul className="flex flex-col gap-6">
      {HELP.map((item) => (
        <HelpItem key={item.name} {...item} />
      ))}
    </ul>
  );
}
