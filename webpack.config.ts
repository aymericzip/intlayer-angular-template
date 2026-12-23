import { mergeConfig } from 'angular-intlayer/webpack';
import { DefinePlugin } from 'webpack';
import { getSiteUrl } from './scripts/siteUrl';

export default mergeConfig({
  module: {
    rules: [
      // `import source from './Demo.ts?raw'` imports the text of a file: the
      // Code tab of each card shows the files the card runs
      {
        resourceQuery: /^\?raw$/,
        type: 'asset/source',
        enforce: 'post',
        loader: './scripts/rawSourceLoader.cjs',
      },
    ],
  },
  plugins: [
    // Origin of the absolute URLs of the SEO metadata
    new DefinePlugin({
      'import.meta.env.NG_APP_SITE_URL': JSON.stringify(getSiteUrl()),
    }),
  ],
});
