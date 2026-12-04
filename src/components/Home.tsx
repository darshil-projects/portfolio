import { About } from '@/components/blocks/home/about';
import { ProjectsOverview } from '@/components/blocks/projects/projects-overview';
import { LatestPosts } from '@/components/blocks/writing/latest-posts';
import { NoteDivider } from '@/components/layout/note-divider';
import { SectionDivider } from '@/components/layout/section-divider';
import type { PostMeta } from '@/lib/posts';

// The home page, top to bottom: about me, what I build and run, then the
// latest posts.
export function Home({ posts }: { posts: PostMeta[] }) {
  return (
    <>
      <About />
      <SectionDivider />
      <ProjectsOverview />
      <NoteDivider />
      <LatestPosts posts={posts} />
    </>
  );
}
