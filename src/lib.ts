import { getCollection, getEntry } from 'astro:content';

export const REPO = 'https://github.com/Barley-Bible/Barley';
export const SHEAF = 'https://sheafpack.org';
// From the key ceremony and the release keystore; they never change.
export const APK_CERT = '2E:C0:EA:1C:93:FC:95:C6:35:89:D8:DD:A8:4B:5D:96:F8:35:60:8E:3E:56:F7:CD:A9:2F:F9:8D:2B:15:F6:E3';
export const ROOT_FINGERPRINT = 'f74e 1994 5b45 42ea ed8f c6d8 7f12 27c7';

export async function newsPosts() {
  const posts = await getCollection('news', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function single<C extends 'home' | 'download'>(collection: C, id: string) {
  const entry = await getEntry(collection, id);
  if (!entry) throw new Error(`missing ${collection} entry "${id}"`);
  return entry.data;
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** The downloads of a release, named as tools/release-*.sh name them. */
export function downloads(version: string, build: number) {
  const base = `${REPO}/releases/download/v${version}`;
  const f = (name: string) => ({ url: `${base}/${name}`, sha256: `${base}/${name}.sha256`, name });
  return {
    android: f(`Barley-${version}-arm64.apk`),
    deb: f(`barley_${version}-${build}_amd64.deb`),
    tarball: f(`Barley-${version}-linux-x86_64.tar.gz`),
    windows: f(`Barley-${version}-windows-x86_64-setup.exe`),
    release: `${REPO}/releases/tag/v${version}`,
  };
}
