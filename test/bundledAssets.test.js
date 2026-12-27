import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_BUNDLED_ASSET_BASE } from "../src/bundledAssetUrls.js";

test("built-in assets are read from a version tag, not a branch", () => {
  assert.match(
    DEFAULT_BUNDLED_ASSET_BASE,
    /\/osu-beatmap-renderer\/v\d+\.\d+\.\d+\/assets$/,
  );
});
