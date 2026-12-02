import Image from 'next/image';
import Link from 'next/link';
import type { MDXRemoteProps } from 'next-mdx-remote/rsc';
import { CodeFigure } from '@/components/blocks/writing/code-figure';
import { IdentityDiagram, SshRoutingDiagram } from '@/components/blocks/writing/git-diagrams';
import { Note } from '@/components/blocks/writing/note';
import { PostHeading } from '@/components/blocks/writing/post-heading';

function MdxLink({ href = '', children, ...props }: React.ComponentProps<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

// Images in posts live in public/images and need a width and height, the
// same rule as everywhere else on the site.
function MdxImage({ src, alt = '', width, height }: React.ComponentProps<'img'>) {
  if (typeof src !== 'string' || !width || !height) return null;
  return <Image src={src} alt={alt} width={Number(width)} height={Number(height)} />;
}

export const mdxComponents: MDXRemoteProps['components'] = {
  a: MdxLink,
  img: MdxImage,
  h2: PostHeading,
  figure: CodeFigure,
  Note,
  SshRoutingDiagram,
  IdentityDiagram,
};
