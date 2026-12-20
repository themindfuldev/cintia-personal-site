import { Resvg, type ResvgRenderOptions } from '@resvg/resvg-js';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { html as toReactElement } from 'satori-html';
import sharp from 'sharp';

// Inter Bold (SIL Open Font License), kept here so builds don't depend on another site.
const fontData = await readFile(
  'src/assets/fonts/inter-latin-ext-700-normal.woff'
);

// The image renderer can't read WebP, so embed the photo as a small JPEG.
// Large embedded images make the build very slow.
const photo = await sharp('public/profile-1.webp')
  .resize(400, 400, { fit: 'cover' })
  .jpeg({ quality: 85 })
  .toBuffer();
const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

const height = 630;
const width = 1200;

const posts = await getCollection('work');

export function getStaticPaths() {
  return posts.map((post: any) => ({
    params: { slug: post.id },
    props: { title: post.data.title, description: post.data.description },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const title = props.title.trim() ?? 'Blogpost';
  const description = props.description ?? null;
  const html = toReactElement(`
  <div style="background-color: white; display: flex; flex-direction: column; height: 100%; padding: 3rem; width: 100%; box-sizing: border-box">
    <div style="display:flex; height: 100%; width: 100%; background-color: white; border: 6px solid black; border-radius: 0.5rem; padding: 2rem; box-sizing: border-box">
      <div style="display: flex; flex-direction: column; justify-content: space-between; width: 100%">
        <div style="display: flex; justify-content: space-between; gap: 2rem;">
          <div style="display: flex; flex-direction: column; gap: 0.75rem; flex: 1;">
            <p style="margin: 0; font-size: 48px;">Cintia Romero</p>
            <p style="margin: 0; font-size: 38px;">${title}</p>
          </div>
          <img src="${photoSrc}" width="200" height="200" style="border: 3px solid black; border-radius: 0.5rem; box-sizing: border-box; flex-shrink: 0" />
        </div>
        <div style="display: flex;">
          <p style="margin: 0; font-size: 24px;">${description}</p>
        </div>
      </div>
    </div>
  </div>
  `);

  const svg = await satori(html, {
    fonts: [
      {
        name: 'Inter Latin',
        data: fontData,
        style: 'normal',
      },
    ],
    height,
    width,
  });

  const opts: ResvgRenderOptions = {
    fitTo: {
      mode: 'width', // If you need to change the size
      value: width,
    },
  };
  const resvg = new Resvg(svg, opts);
  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();

  return new Response(new Uint8Array(pngBuffer), {
    headers: {
      'content-type': 'image/png',
    },
  });
};
