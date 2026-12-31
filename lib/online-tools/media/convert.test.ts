import { beforeAll, describe, expect, it, vi } from 'vitest';
import * as mb from 'mediabunny';
import { compressVideo, convertAudioWebCodecs, trimVideo } from './convert';

// Node has no WebCodecs, so nothing can be re-encoded here. The mock reports
// the encoders as available and turns every conversion into a stream copy; the
// other options, including the tags under test, are passed on as they are.
vi.mock('mediabunny', async (importOriginal) => {
  const real = await importOriginal<typeof import('mediabunny')>();
  const copyOnly = (t: unknown) =>
    (t as { discard?: boolean } | undefined)?.discard ? { discard: true } : {};
  return {
    ...real,
    canEncodeVideo: async () => true,
    canEncodeAudio: async () => true,
    Conversion: {
      init: (o: import('mediabunny').ConversionOptions) =>
        real.Conversion.init({
          ...o,
          copy: {},
          video: copyOnly(o.video),
          audio: copyOnly(o.audio),
        }),
    },
  };
});

/** One second of black video with silence, titled "My clip", with a ©xyz GPS tag like Android phones write. */
const CLIP = [
  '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',
].join('');

const LOCATION = '+52.5164+013.3777/';
const clip = () =>
  new File([Buffer.from(CLIP, 'base64')], 'clip.mp4', { type: 'video/mp4' });
const text = async (b: Blob) =>
  Buffer.from(await b.arrayBuffer()).toString('latin1');
const tags = (b: Blob) =>
  new mb.Input({
    source: new mb.BlobSource(b),
    formats: mb.ALL_FORMATS,
  }).getMetadataTags();

const noop = () => {};

describe('metadata in converted media', () => {
  beforeAll(async () => {
    // The fixture must carry what the tests expect to disappear.
    expect(await text(clip())).toContain(LOCATION);
    expect((await tags(clip())).title).toBe('My clip');
  });

  it('compressVideo drops the location and all other tags', async () => {
    const out = await compressVideo(clip(), {
      container: 'mp4',
      quality: 'balanced',
      maxHeight: null,
      removeAudio: false,
      onProgress: noop,
      signal: {},
    });
    expect(out.size).toBeGreaterThan(0);
    expect(await text(out)).not.toContain(LOCATION);
    expect(await tags(out)).toEqual({});
  });

  it.each([true, false])(
    'trimVideo drops the location and all other tags (precise: %s)',
    async (precise) => {
      const { blob } = await trimVideo(clip(), {
        start: 0,
        end: 1,
        precise,
        onProgress: noop,
        signal: {},
      });
      expect(blob.size).toBeGreaterThan(0);
      expect(await text(blob)).not.toContain(LOCATION);
      expect(await tags(blob)).toEqual({});
    },
  );

  it('convertAudioWebCodecs drops the location but keeps the title', async () => {
    const out = await convertAudioWebCodecs(clip(), 'm4a', 64, noop);
    expect(await text(out)).not.toContain(LOCATION);
    expect((await tags(out)).title).toBe('My clip');
  });
});
