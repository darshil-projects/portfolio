import { Children, isValidElement } from 'react';
import { IconBrandGit, IconFileCode, IconKey, IconTerminal2 } from '@tabler/icons-react';
import { CopyButton } from '@/components/blocks/writing/mdx/copy-button';

type DataProps = Record<string, unknown> & { children?: React.ReactNode };

const SHELLS = new Set(['bash', 'sh', 'shell', 'zsh', 'console']);

// Label icon: a terminal for commands, a key for SSH files, the Git mark
// for Git config, a page for anything else.
function LabelIcon({ shell, name }: { shell: boolean; name: string }) {
  const Icon = shell
    ? IconTerminal2
    : name.includes('.ssh')
      ? IconKey
      : name.includes('gitconfig')
        ? IconBrandGit
        : IconFileCode;
  return <Icon aria-hidden size={15} stroke={1.75} className="shrink-0 text-foreground-subtle" />;
}

// A highlighted code block from rehype-pretty-code, in the same double
// frame as the contact card: the outer band holds the label and the copy
// button, the code sits on a raised screen inside it. Shell blocks are
// labeled "Terminal" and get a "$" prompt drawn in CSS, so copying takes
// the commands alone. Lines marked `{n}#out` in the fence are the
// command's output: no prompt, quieter color, left out of the copy.
// Colors follow VS Code's Light+ and Dark+ themes.
export function CodeFigure({ children, ...props }: DataProps) {
  const parts = Children.toArray(children).filter(isValidElement<DataProps>);
  const caption = parts.find((part) => 'data-rehype-pretty-code-title' in part.props);
  const pre = parts.find((part) => 'data-language' in part.props && part !== caption);
  const language = String(pre?.props['data-language'] ?? '');
  const shell = SHELLS.has(language);
  const name = shell ? 'Terminal' : String(caption?.props.children ?? language);

  return (
    <figure {...props} className={`code-figure ${shell ? 'code-terminal' : 'code-editor'}`}>
      <div className="flex h-10 items-center justify-between gap-3 pr-0.5 pl-2">
        <span className="flex min-w-0 items-center gap-2 font-mono text-caption text-foreground-muted">
          <LabelIcon shell={shell} name={name} />
          <span className="truncate">{name}</span>
        </span>
        <CopyButton />
      </div>
      <div className="code-screen">{pre}</div>
    </figure>
  );
}
