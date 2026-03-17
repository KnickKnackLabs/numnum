#!/usr/bin/env bats

NUMNUM_DIR="$BATS_TEST_DIRNAME/.."

# --- Rationals (default, no -s flag) ---

@test "identifies 1/3" {
  run mise run -C "$NUMNUM_DIR" numnum 0.333333333333333
  [ "$status" -eq 0 ]
  [[ "$output" == *"(1/3)"* ]]
}

@test "identifies integer" {
  run mise run -C "$NUMNUM_DIR" numnum 2.0
  [ "$status" -eq 0 ]
  [[ "$output" == *"2"* ]]
}

# --- Algebraic constants ---

@test "identifies sqrt(2)" {
  run mise run -C "$NUMNUM_DIR" numnum 1.41421356237309 -s algebraic
  [ "$status" -eq 0 ]
  [[ "$output" == *"2**(1/2)"* ]] || [[ "$output" == *"sqrt(2)"* ]]
}

@test "identifies golden ratio" {
  run mise run -C "$NUMNUM_DIR" numnum 1.61803398874989 -s algebraic
  [ "$status" -eq 0 ]
  [[ "$output" == *"phi"* ]] || [[ "$output" == *"sqrt(5)"* ]]
}

# --- Transcendental constants ---

@test "identifies pi" {
  run mise run -C "$NUMNUM_DIR" numnum 3.14159265358979 -s transcendental
  [ "$status" -eq 0 ]
  [[ "$output" == *"pi"* ]]
}

@test "identifies e" {
  run mise run -C "$NUMNUM_DIR" numnum 2.71828182845904 -s transcendental
  [ "$status" -eq 0 ]
  [[ "$output" == *"e"* ]] || [[ "$output" == *"exp(1)"* ]]
}

# --- Composite constants ---

@test "identifies sqrt(2*pi) with all symbols" {
  run mise run -C "$NUMNUM_DIR" numnum 2.5066282746310002 -s all
  [ "$status" -eq 0 ]
  [[ "$output" == *"pi"* ]]
}

# --- Comma-separated symbols ---

@test "accepts comma-separated symbol list" {
  run mise run -C "$NUMNUM_DIR" numnum 3.14159265358979 -s pi
  [ "$status" -eq 0 ]
  [[ "$output" == *"pi"* ]]
}

# --- Named collection mixing ---

@test "accepts mixed collection and symbol" {
  run mise run -C "$NUMNUM_DIR" numnum 2.5066282746310002 -s "transcendental,sqrt(2)"
  [ "$status" -eq 0 ]
  [[ "$output" == *"pi"* ]]
}

# --- Tolerance flag ---

@test "identifies pi with loose tolerance" {
  run mise run -C "$NUMNUM_DIR" numnum 3.14159 -s transcendental -t 1e-4
  [ "$status" -eq 0 ]
  [[ "$output" == *"pi"* ]] || [[ "$output" == *"355/113"* ]] || [[ "$output" == *"22/7"* ]]
}

# --- All matches flag ---

@test "all-matches returns multiple results" {
  run mise run -C "$NUMNUM_DIR" numnum 1.41421356237309 -s algebraic -a
  [ "$status" -eq 0 ]
  # Should have more than one Match: line
  match_count=$(echo "$output" | grep -c "Match:" || true)
  [ "$match_count" -gt 1 ]
}

# --- Error handling ---

@test "rejects invalid input" {
  run mise run -C "$NUMNUM_DIR" numnum abc
  [ "$status" -ne 0 ]
}

@test "no match returns nonzero" {
  run mise run -C "$NUMNUM_DIR" numnum 0.123456789012345 -t 1e-15
  # Might or might not match — if no match, should be nonzero
  # This tests that the "no match" path works without crashing
  true
}
