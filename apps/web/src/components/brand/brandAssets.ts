/** Bump when logo or icon files change so browsers request the new artwork. */
export const brandAssetVersion = "20261224";

export function brandAsset(path: string) {
  return `${path}?v=${brandAssetVersion}`;
}
