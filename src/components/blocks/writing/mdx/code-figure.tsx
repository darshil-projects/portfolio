import { Children, isValidElement } from 'react';
import { IconBrandGit, IconFileCode, IconKey, IconTerminal2 } from '@tabler/icons-react';
import { CopyButton } from '@/components/blocks/writing/mdx/copy-button';

type DataProps = Record<string, unknown> & { children?: React.ReactNode };

const SHELLS = new Set(['bash', 'sh', 'shell', 'zsh', 'console']);

// File icon by name: SSH files get a key, Git config gets the Git mark.
function FileIcon({ name }: { name: string }) {
  const Icon = name.includes('.ssh')
    ? IconKey
    : name.includes('gitconfig')
      ? IconBrandGit
      : IconFileCode;
  return <Icon aria-hidden size={16} stroke={1.75} className="shrink-0 text-code-keyword" />;
}

// A highlighted code block from rehype-pretty-code. A transparent card with
// a ring; inside it, a raised header card holds an icon and the label on
// the left and the copy button on the right, and the code sits below on
// the page's own surface. Shell commands are labeled "darshil@ubuntu: ~"
// (centered) and get a prompt before each line, drawn in CSS so copying
// takes the command alone. Files show their name. Colors follow VS Code's
// Light+ and Dark+ themes.
export function CodeFigure({ children, ...props }: DataProps) {
  const parts = Children.toArray(children).filter(isValidElement<DataProps>);
  const caption = parts.find((part) => 'data-rehype-pretty-code-title' in part.props);
  const pre = parts.find((part) => 'data-language' in part.props && part !== caption);
  const language = String(pre?.props['data-language'] ?? '');
  const shell = SHELLS.has(language);
  const name = String(caption?.props.children ?? language);

  return (
    <figure {...props} className={`code-figure ${shell ? 'code-terminal' : 'code-editor'}`}>
      <div className="code-header relative flex min-h-11 items-center justify-between gap-3 pr-1.5 pl-3.5">
        {shell ? (
          <>
            <IconTerminal2
              aria-hidden
              size={16}
              stroke={1.75}
              className="shrink-0 text-foreground-subtle"
            />
            <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-caption text-foreground-muted">
              darshil@ubuntu: ~
            </span>
          </>
        ) : (
          <span className="flex min-w-0 items-center gap-2 font-mono text-caption text-foreground-muted">
            <FileIcon name={name} />
            <span className="truncate">{name}</span>
          </span>
        )}
        <CopyButton />
      </div>
      {pre}
    </figure>
  );
}
