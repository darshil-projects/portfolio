import Image from 'next/image';
import { RepoCard } from '@/components/blocks/repo-card';
import type { Project } from '@/data/projects';

// What a project looks like: its live site's screenshot, whole at its own
// shape, or its repo's GitHub card. Shown on the /projects card and in the
// home page's link preview. `sizes` is the width it's drawn at.
export function ProjectPreview({
  preview,
  mark,
  sizes,
}: Pick<Project, 'preview' | 'mark'> & { sizes: string }) {
  if (preview.kind === 'repo') {
    return <RepoCard repo={preview.repo} description={preview.description} mark={mark} />;
  }
  return (
    <Image
      src={preview.src}
      alt=""
      width={preview.width}
      height={preview.height}
      sizes={sizes}
      quality={90}
      className="block h-auto w-full"
    />
  );
}
