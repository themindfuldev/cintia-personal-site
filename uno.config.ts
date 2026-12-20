import {
  defineConfig,
  presetIcons,
  presetWind3,
} from 'unocss';

export default defineConfig({
  presets: [
    presetWind3(),
    presetIcons({
      collections: {
        logos: () =>
          import('@iconify-json/logos/icons.json').then((i) => i.default),
        mdi: () =>
          import('@iconify-json/mdi/icons.json').then((l) => l.default),
      },
    }),
  ],
});
