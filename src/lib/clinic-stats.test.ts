import assert from "node:assert/strict";
import { test } from "node:test";
import { getPublicClinicStats } from "./clinic-stats";

test("returns confirmed 8+ Years of Healthcare Experience when input is undefined, null, or empty", () => {
  const expected = [
    { value: "8", suffix: "+", label: "Years of Healthcare Experience" },
  ];

  assert.deepEqual(getPublicClinicStats(undefined), expected);
  assert.deepEqual(getPublicClinicStats(null), expected);
  assert.deepEqual(getPublicClinicStats([]), expected);
});

test("ignores malformed array entries (null, undefined, primitives, missing/blank labels)", () => {
  const input = [
    null,
    undefined,
    "invalid",
    42,
    {},
    { value: "10" },
    { label: "", value: "10" },
    { label: "   ", value: "10" },
    { label: 123, value: "10" },
    { label: "Years of experience", value: "0", suffix: "+" },
  ];

  assert.deepEqual(getPublicClinicStats(input), [
    { value: "8", suffix: "+", label: "Years of Healthcare Experience" },
  ]);
});

test("prevents stale CMS values (0, 20, 20+) from overriding confirmed 8+ experience", () => {
  for (const staleValue of ["0", "20", "20+", 0, 20]) {
    const result = getPublicClinicStats([
      { label: "Years of experience", value: staleValue, suffix: "+" },
    ]);
    assert.deepEqual(result, [
      { value: "8", suffix: "+", label: "Years of Healthcare Experience" },
    ]);
  }
});

test("deduplicates multiple experience entries so confirmed experience appears only once", () => {
  const result = getPublicClinicStats([
    { label: "Years of experience", value: "0", suffix: "+" },
    { label: "Healthcare Experience", value: "20", suffix: "+" },
    { label: "Specialists on team", value: "6", suffix: "+" },
  ]);

  assert.deepEqual(result, [
    { value: "8", suffix: "+", label: "Years of Healthcare Experience" },
    { label: "Specialists on team", value: "6", suffix: "+" },
  ]);
});

test("hides zero, negative, missing, and invalid patient/specialist counts while preserving positive ones", () => {
  const result = getPublicClinicStats([
    { label: "Years of experience", value: "0", suffix: "+" },
    { label: "Happy patients treated", value: "0", suffix: "+" },
    { label: "Specialists on team", value: "-3", suffix: "+" },
    { label: "Dental chairs", value: "N/A" },
    { label: "Missing value" },
    { label: "Verified specialists", value: "5", suffix: "+" },
  ]);

  assert.deepEqual(result, [
    { value: "8", suffix: "+", label: "Years of Healthcare Experience" },
    { label: "Verified specialists", value: "5", suffix: "+" },
  ]);
});
