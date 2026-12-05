import { describe, expect, it } from 'vitest';

import { writeBundleTypeMarker } from './bundle-type-markers.ts';

const binaryWith = (...parts: string[]) => Buffer.from(parts.join(''), 'ascii');

describe('writeBundleTypeMarker', () => {
  it.each([
    ['msi', '__TAURI_BUNDLE_TYPE_VAR_MSI'],
    ['nsis', '__TAURI_BUNDLE_TYPE_VAR_NSS'],
  ] as const)(
    'replaces the placeholder with the %s marker',
    (bundleType, marker) => {
      const binary = binaryWith('head', '__TAURI_BUNDLE_TYPE_VAR_UNK', 'tail');

      const patched = writeBundleTypeMarker(binary, bundleType);

      expect(patched.toString('ascii')).toBe(`head${marker}tail`);
    },
  );

  it('leaves the input binary unchanged', () => {
    const binary = binaryWith('head', '__TAURI_BUNDLE_TYPE_VAR_UNK', 'tail');

    writeBundleTypeMarker(binary, 'msi');

    expect(binary.toString('ascii')).toBe(
      'head__TAURI_BUNDLE_TYPE_VAR_UNKtail',
    );
  });

  it('throws when the placeholder is missing', () => {
    const binary = binaryWith('head', '__TAURI_BUNDLE_TYPE_VAR_MSI', 'tail');

    expect(() => writeBundleTypeMarker(binary, 'msi')).toThrow(
      new Error('__TAURI_BUNDLE_TYPE_VAR_UNK not found in binary'),
    );
  });

  it('throws when the placeholder appears more than once', () => {
    const binary = binaryWith(
      '__TAURI_BUNDLE_TYPE_VAR_UNK',
      'middle',
      '__TAURI_BUNDLE_TYPE_VAR_UNK',
    );

    expect(() => writeBundleTypeMarker(binary, 'nsis')).toThrow(
      new Error('__TAURI_BUNDLE_TYPE_VAR_UNK found more than once in binary'),
    );
  });
});
