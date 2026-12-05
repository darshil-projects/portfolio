import Image from 'next/image';
import { ProjectIcon } from '@/components/blocks/projects/project-icon';
import { BrowserWindow } from '@/components/blocks/projects/browser-window';
import { RepoCard } from '@/components/blocks/projects/repo-card';
import { StageBadge } from '@/components/blocks/projects/stage-badge';
import { TrackedProjectLink } from '@/components/blocks/projects/tracked-project-link';
import { previewUrl, type Project } from '@/data/projects';

// A project on /projects: the home card's double frame, with a wallpaper
// behind a small macOS Chrome window. Live sites show their screenshot
// whole, at its own shape, and the wallpaper grows around the window;
// projects without one show their repo's social card. Below, one row:
// mark, name and stage. The whole card links out.
export function ShowcaseCard({ id, name, mark, href, stage, wallpaper, crop, preview }: Project) {
  return (
    <TrackedProjectLink
      href={href}
      project={id}
      surface="showcase"
      className="project-frame block rounded-frame border border-border p-2"
    >
      <div className="project-card flex flex-col overflow-hidden rounded-xl bg-background">
        <div className="relative isolate grid place-items-center overflow-hidden px-4 py-5 sm:px-5">
          <Image
            src={`/images/wallpapers/${wallpaper}.jpg`}
            alt=""
            width={1600}
            height={1600}
            sizes="(min-width: 640px) 320px, 100vw"
            style={{ objectPosition: crop }}
            className="showcase-wallpaper absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="w-full">
            <BrowserWindow title={name} mark={mark} url={previewUrl({ href, preview })}>
              {preview.kind === 'site' ? (
                <Image
                  src={preview.src}
                  alt=""
                  width={preview.width}
                  height={preview.height}
                  sizes="(min-width: 640px) 290px, 100vw"
                  quality={90}
                  className="block h-auto w-full"
                />
              ) : (
                <RepoCard repo={preview.repo} description={preview.description} mark={mark} />
              )}
            </BrowserWindow>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-3 py-3">
          <ProjectIcon mark={mark} />
          <h2 className="min-w-0 flex-1 truncate text-body-sm font-medium text-foreground">
            {name}
          </h2>
          <StageBadge stage={stage} />
        </div>
      </div>
    </TrackedProjectLink>
  );
}
