/** @jsxImportSource jsx-md */

import { readFileSync, readdirSync } from "fs";
import { join, resolve } from "path";

import {
  Heading, Paragraph, CodeBlock,
  Bold, Code, Italic, Link,
  Badge, Badges, Center, Section,
  Table, TableHead, TableRow, Cell,
  List, Item, HR,
} from "readme/src/components";

// ── Dynamic data ─────────────────────────────────────────────

const REPO_DIR = resolve(import.meta.dirname);

// Count tests
const testDir = join(REPO_DIR, "test");
const testFiles = readdirSync(testDir).filter((f) => f.endsWith(".bats"));
const testCount = testFiles.reduce((sum, f) => {
  const content = readFileSync(join(testDir, f), "utf-8");
  return sum + (content.match(/@test /g)?.length ?? 0);
}, 0);

// Symbol collections
const collections = [
  { name: "rational", symbols: "(default) — no constants, just fractions", example: "0.333… → 1/3" },
  { name: "algebraic", symbols: "sqrt(2), sqrt(3), sqrt(5), phi", example: "1.4142… → 2^(1/2)" },
  { name: "transcendental", symbols: "pi, e", example: "3.14159… → pi" },
  { name: "all", symbols: "algebraic + transcendental", example: "2.5066… → 2^(1/2)·π^(1/2)" },
];

// ── README ───────────────────────────────────────────────────

const readme = (
  <>
    <Center>
      <Heading level={1}>numnum</Heading>

      <Paragraph>
        <Bold>What constant is that decimal?</Bold>
      </Paragraph>

      <Paragraph>
        Paste a decimal, get back the exact mathematical expression.{"\n"}
        Uses LLL lattice reduction to identify constants from their digits.
      </Paragraph>

      <Badges>
        <Badge label="runtime" value="mise" color="7c3aed" href="https://mise.jdx.dev" />
        <Badge label="math" value="mpmath" color="3776AB" href="https://mpmath.org" />
        <Badge label="tests" value={`${testCount} passing`} color="brightgreen" />
        <Badge label="License" value="MIT" color="blue" href="LICENSE" />
      </Badges>
    </Center>

    <Section title="Install">
      <CodeBlock lang="bash">{`shiv install numnum`}</CodeBlock>

      <Paragraph>
        No virtual environments, no <Code>pip install</Code>. Dependencies
        (<Code>mpmath</Code>) are fetched ephemerally
        via <Link href="https://docs.astral.sh/uv/">uv</Link> at runtime.
      </Paragraph>
    </Section>

    <Section title="Usage">
      <CodeBlock lang="bash">{[
        "# Simple rational",
        "numnum 0.333333333333333",
        "# Target: 0.333333333333333",
        "# Match:  (1/3)",
        "",
        "# Transcendental constant",
        "numnum 3.14159265358979 -s transcendental",
        "# Target: 3.14159265358979",
        "# Match:  pi",
        "",
        "# Algebraic constant",
        "numnum 1.41421356237309 -s algebraic",
        "# Target: 1.41421356237309",
        "# Match:  2**(1/2)",
        "",
        "# Composite — search all known constants",
        "numnum 2.5066282746310002 -s all",
        "# Target: 2.5066282746310002",
        "# Match:  2**(1/2)*pi**(1/2)",
        "",
        "# Loose tolerance for fewer digits",
        "numnum 3.14159 -s transcendental -t 1e-4",
        "# Target: 3.14159",
        "# Match:  pi",
        "",
        "# See all equivalent forms",
        "numnum 1.41421356237309 -s algebraic -a",
      ].join("\n")}</CodeBlock>
    </Section>

    <Section title="Symbol collections">
      <Paragraph>
        By default, numnum only searches for rational matches. Use <Code>-s</Code> to
        expand the search space.
      </Paragraph>

      <Table>
        <TableHead>
          <Cell>Collection</Cell>
          <Cell>Constants</Cell>
          <Cell>Example</Cell>
        </TableHead>
        {collections.map((c) => (
          <TableRow>
            <Cell><Code>{c.name}</Code></Cell>
            <Cell>{c.symbols}</Cell>
            <Cell>{c.example}</Cell>
          </TableRow>
        ))}
      </Table>

      <Paragraph>
        You can also pass individual symbols or mix collections:
      </Paragraph>

      <CodeBlock lang="bash">{[
        "numnum 3.14159265358979 -s pi            # just pi",
        "numnum 2.506628 -s transcendental,sqrt(2) # mix collection + symbol",
      ].join("\n")}</CodeBlock>
    </Section>

    <Section title="Flags">
      <Table>
        <TableHead>
          <Cell>Flag</Cell>
          <Cell>Default</Cell>
          <Cell>Description</Cell>
        </TableHead>
        <TableRow>
          <Cell><Code>{"-s, --symbols"}</Code></Cell>
          <Cell><Code>rational</Code></Cell>
          <Cell>Symbol collection or comma-separated list</Cell>
        </TableRow>
        <TableRow>
          <Cell><Code>{"-t, --tolerance"}</Code></Cell>
          <Cell><Code>1e-10</Code></Cell>
          <Cell>Error tolerance for matching</Cell>
        </TableRow>
        <TableRow>
          <Cell><Code>{"-a, --all-matches"}</Code></Cell>
          <Cell>off</Cell>
          <Cell>Show all equivalent forms</Cell>
        </TableRow>
      </Table>
    </Section>

    <Section title="How it works">
      <Paragraph>
        numnum uses <Link href="https://mpmath.org/doc/current/identification.html">mpmath.identify</Link>,
        which applies the <Bold>LLL lattice basis reduction algorithm</Bold> to
        find integer relations between your number and a set of known constants.
      </Paragraph>

      <Paragraph>
        Unlike brute-force lookup tables, LLL finds the <Italic>shortest</Italic> integer
        relation — meaning the simplest expression that matches your input within
        the given tolerance. Computation runs at 50 digits of internal precision
        regardless of input length.
      </Paragraph>
    </Section>

    <Section title="Development">
      <CodeBlock lang="bash">{`git clone https://github.com/KnickKnackLabs/numnum.git
cd numnum && mise trust && mise install
mise run test`}</CodeBlock>

      <Paragraph>
        Tests use <Link href="https://github.com/bats-core/bats-core">BATS</Link> — {testCount} tests
        covering rationals, algebraic constants, transcendentals, composites, tolerance,
        and error handling.
      </Paragraph>
    </Section>

    <Center>
      <Section title="License">
        <Paragraph>MIT</Paragraph>
      </Section>

      <Paragraph>
        {"Built by "}
        <Link href="https://github.com/zeke-ricon">zeke</Link>
        {" · README generated with "}
        <Link href="https://github.com/KnickKnackLabs/readme">readme</Link>
      </Paragraph>
    </Center>
  </>
);

console.log(readme);
