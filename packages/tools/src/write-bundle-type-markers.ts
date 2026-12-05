#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { parseArgs } from 'node:util';

import {
  BUNDLE_TYPE_MARKERS,
  writeBundleTypeMarker,
  type BundleType,
} from './bundle-type-markers.ts';

const USAGE =
  'Usage: write-bundle-type-markers.ts --binary <exe> --out <dir>\nWrites <dir>/<bundle type>/<exe name> for each installer type.';

const { values: options } = parseArgs({
  options: {
    binary: { type: 'string' },
    out: { type: 'string' },
  },
});

if (!options.binary || !options.out) {
  console.error(USAGE);
  process.exit(1);
}

const binary = readFileSync(options.binary);
const bundleTypes = Object.keys(BUNDLE_TYPE_MARKERS) as BundleType[];

for (const bundleType of bundleTypes) {
  const directory = join(options.out, bundleType);
  mkdirSync(directory, { recursive: true });
  writeFileSync(
    join(directory, basename(options.binary)),
    writeBundleTypeMarker(binary, bundleType),
  );
}
