// @ts-check
/** @typedef {import('webpack').Configuration} WebpackConfig */

/** @type WebpackConfig */
module.exports = {
  mode: 'production',
  bail: true,
  output: {
    filename: 'js/[name].[contenthash].js',
    chunkFilename: 'js/[name].[contenthash].js',
    cssFilename: 'styles/[name]-[contenthash].css',
    cssChunkFilename: 'styles/[name]-[contenthash].css',
  },
};
