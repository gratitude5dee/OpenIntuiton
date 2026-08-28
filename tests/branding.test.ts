import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

describe("OpenIntuition branding", () => {
  it("keeps the legacy word only in the requested title", () => {
    const legacyWord = ["Ins", "tinct"].join("");
    const matches = execFileSync(
      "git",
      ["grep", "-niI", legacyWord, "--", "."],
      { encoding: "utf8" }
    ).trim();

    expect(matches).toBe(
      `README.md:1:# Intuition > ${["Ins", "tinct"].join("")}`
    );
  });
});
