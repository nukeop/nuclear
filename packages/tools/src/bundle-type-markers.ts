const PLACEHOLDER_MARKER = '__TAURI_BUNDLE_TYPE_VAR_UNK';

export const BUNDLE_TYPE_MARKERS = {
  msi: '__TAURI_BUNDLE_TYPE_VAR_MSI',
  nsis: '__TAURI_BUNDLE_TYPE_VAR_NSS',
} as const;

export type BundleType = keyof typeof BUNDLE_TYPE_MARKERS;

export const writeBundleTypeMarker = (
  binary: Buffer,
  bundleType: BundleType,
) => {
  const placeholder = Buffer.from(PLACEHOLDER_MARKER, 'ascii');
  const offset = binary.indexOf(placeholder);

  if (offset === -1) {
    throw new Error(`${PLACEHOLDER_MARKER} not found in binary`);
  }
  if (binary.indexOf(placeholder, offset + 1) !== -1) {
    throw new Error(`${PLACEHOLDER_MARKER} found more than once in binary`);
  }

  const patched = Buffer.from(binary);
  patched.write(BUNDLE_TYPE_MARKERS[bundleType], offset, 'ascii');
  return patched;
};
