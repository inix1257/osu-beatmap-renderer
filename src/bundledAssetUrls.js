/**
 * Git tag the built-in assets are read from. Pinned, so changing `assets/` on
 * `main` cannot alter or break a published version. To ship changed assets,
 * push a tag that contains them, then set it here.
 */
const ASSET_TAG = "v0.2.0";

/**
 * Default host for built-in skin textures and hitsound samples (repo `assets/`).
 * @see https://github.com/inix1257/osu-beatmap-renderer/tree/v0.2.0/assets
 */
export const DEFAULT_BUNDLED_ASSET_BASE = `https://raw.githubusercontent.com/inix1257/osu-beatmap-renderer/${ASSET_TAG}/assets`;

/** @type {readonly string[]} */
export const HITSOUND_SAMPLE_FILES = [
  "normal-hitnormal.wav",
  "normal-hitwhistle.wav",
  "normal-hitfinish.wav",
  "normal-hitclap.wav",
  "soft-hitnormal.wav",
  "soft-hitwhistle.wav",
  "soft-hitfinish.wav",
  "soft-hitclap.wav",
  "drum-hitnormal.wav",
  "drum-hitwhistle.wav",
  "drum-hitfinish.wav",
  "drum-hitclap.wav",
];
