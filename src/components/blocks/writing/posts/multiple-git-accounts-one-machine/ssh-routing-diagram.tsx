import { Box, Comment, Diagram, Wire, Zone } from '@/components/blocks/writing/mdx/diagram';

// Each remote host alias picks one key, and each key signs in as one
// account. The middle column is the SSH config, the focal part.
export function SshRoutingDiagram() {
  const id = 'ssh-routing';
  return (
    <Diagram
      id={id}
      title="How a host alias picks the account"
      desc="The work and personal host aliases in a remote URL each map to their own SSH key in ~/.ssh/config, and GitHub signs in as the account that owns that key."
      width={640}
      height={224}
      caption="The alias in the remote URL picks the key, and the key picks the account."
    >
      <Comment x={0} y={12}>
        remote host
      </Comment>
      <Comment x={232} y={12}>
        ~/.ssh/config
      </Comment>
      <Comment x={464} y={12}>
        github account
      </Comment>
      <Zone x={216} y={24} w={208} h={192} />

      <Wire d="M176 72 H228" step={1} id={id} />
      <Wire d="M176 168 H228" step={1} id={id} />
      <Wire d="M408 72 H460" step={3} id={id} />
      <Wire d="M408 168 H460" step={3} id={id} />

      <Box x={0} y={44} w={176} name="Work repo" sub="github.com-work" tone="type" step={0} />
      <Box
        x={0}
        y={140}
        w={176}
        name="Personal repo"
        sub="github.com-personal"
        tone="type"
        step={0}
      />
      <Box x={232} y={44} w={176} name="Work key" sub="id_ed25519_work" tone="string" step={2} />
      <Box
        x={232}
        y={140}
        w={176}
        name="Personal key"
        sub="id_ed25519_personal"
        tone="string"
        step={2}
      />
      <Box x={464} y={44} w={176} name="Work account" sub="github.com" tone="keyword" step={4} />
      <Box
        x={464}
        y={140}
        w={176}
        name="Personal account"
        sub="github.com"
        tone="keyword"
        step={4}
      />
    </Diagram>
  );
}
