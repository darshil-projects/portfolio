import { Box, Comment, Diagram, Wire, Zone } from '@/components/blocks/writing/diagram';

// Diagrams for the post on running several Git accounts on one machine.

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

// Which identity a commit gets, decided by the folder the repo sits in.
// The refusal is the focal outcome: it is what keeps the wrong name off.
export function IdentityDiagram() {
  const id = 'identity';
  return (
    <Diagram
      id={id}
      title="How the folder picks the commit identity"
      desc="A commit in ~/work/ uses the work email, one in ~/personal/ uses the personal email, and anywhere else Git refuses to commit because useConfigOnly is set."
      width={640}
      height={216}
      caption="Git reads the repo's path. No matching folder means no identity, so the commit stops."
    >
      <Wire d="M144 94 H160 Q168 94 168 86 V36 Q168 28 176 28 H192" step={1} id={id} />
      <Wire d="M144 108 H192" step={1} id={id} />
      <Wire d="M144 122 H160 Q168 122 168 130 V180 Q168 188 176 188 H192" step={1} id={id} accent />
      <Wire d="M376 28 H428" step={3} id={id} />
      <Wire d="M376 108 H428" step={3} id={id} />
      <Wire d="M376 188 H428" step={3} id={id} accent />

      <Box x={0} y={80} w={144} name="git commit" sub="checks the path" step={0} />
      <Box x={196} y={0} w={180} name="In ~/work/" sub="includeIf gitdir" tone="keyword" step={2} />
      <Box
        x={196}
        y={80}
        w={180}
        name="In ~/personal/"
        sub="includeIf gitdir"
        tone="keyword"
        step={2}
      />
      <Box x={196} y={160} w={180} name="Anywhere else" sub="no rule matches" step={2} />
      <Box x={432} y={0} w={208} name="you@work.com" sub=".gitconfig-work" tone="string" step={4} />
      <Box
        x={432}
        y={80}
        w={208}
        name="you@personal.com"
        sub=".gitconfig-personal"
        tone="string"
        step={4}
      />
      <Box
        x={432}
        y={160}
        w={208}
        name="Commit refused"
        sub="useConfigOnly = true"
        tone="function"
        step={4}

        accent
      />
    </Diagram>
  );
}
