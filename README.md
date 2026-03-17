<div align="center">

# numnum

**What constant is that decimal?**

Paste a decimal, get back the exact mathematical expression.
Uses LLL lattice reduction to identify constants from their digits.

[![runtime: mise](https://img.shields.io/badge/runtime-mise-7c3aed?style=flat)](https://mise.jdx.dev)
[![math: mpmath](https://img.shields.io/badge/math-mpmath-3776AB?style=flat)](https://mpmath.org)
![tests: 13 passing](https://img.shields.io/badge/tests-13%20passing-brightgreen?style=flat)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat)](LICENSE)

</div>

## Install

```bash
shiv install numnum
```

No virtual environments, no `pip install`. Dependencies (`mpmath`) are fetched ephemerally via [uv](https://docs.astral.sh/uv/) at runtime.

## Usage

```bash
# Simple rational
numnum 0.333333333333333
# Target: 0.333333333333333
# Match:  (1/3)

# Transcendental constant
numnum 3.14159265358979 -s transcendental
# Target: 3.14159265358979
# Match:  pi

# Algebraic constant
numnum 1.41421356237309 -s algebraic
# Target: 1.41421356237309
# Match:  2**(1/2)

# Composite — search all known constants
numnum 2.5066282746310002 -s all
# Target: 2.5066282746310002
# Match:  2**(1/2)*pi**(1/2)

# Loose tolerance for fewer digits
numnum 3.14159 -s transcendental -t 1e-4
# Target: 3.14159
# Match:  pi

# See all equivalent forms
numnum 1.41421356237309 -s algebraic -a
```

## Symbol collections

By default, numnum only searches for rational matches. Use `-s` to expand the search space.

| Collection | Constants | Example |
| --- | --- | --- |
| `rational` | (default) — no constants, just fractions | 0.333… → 1/3 |
| `algebraic` | sqrt(2), sqrt(3), sqrt(5), phi | 1.4142… → 2^(1/2) |
| `transcendental` | pi, e | 3.14159… → pi |
| `all` | algebraic + transcendental | 2.5066… → 2^(1/2)·π^(1/2) |

You can also pass individual symbols or mix collections:

```bash
numnum 3.14159265358979 -s pi            # just pi
numnum 2.506628 -s transcendental,sqrt(2) # mix collection + symbol
```

## Flags

| Flag | Default | Description |
| --- | --- | --- |
| `-s, --symbols` | `rational` | Symbol collection or comma-separated list |
| `-t, --tolerance` | `1e-10` | Error tolerance for matching |
| `-a, --all-matches` | off | Show all equivalent forms |

## How it works

numnum uses [mpmath.identify](https://mpmath.org/doc/current/identification.html), which applies the **LLL lattice basis reduction algorithm** to find integer relations between your number and a set of known constants.

Unlike brute-force lookup tables, LLL finds the *shortest* integer relation — meaning the simplest expression that matches your input within the given tolerance. Computation runs at 50 digits of internal precision regardless of input length.

## Development

```bash
git clone https://github.com/KnickKnackLabs/numnum.git
cd numnum && mise trust && mise install
mise run test
```

Tests use [BATS](https://github.com/bats-core/bats-core) — 13 tests covering rationals, algebraic constants, transcendentals, composites, tolerance, and error handling.

<div align="center">

## License

MIT

Built by [zeke](https://github.com/zeke-ricon) · README generated with [readme](https://github.com/KnickKnackLabs/readme)

</div>
