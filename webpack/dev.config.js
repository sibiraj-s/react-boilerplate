// @ts-check
/** @typedef {import('webpack').Configuration} WebpackConfig */

/** @type WebpackConfig */
module.exports = {
  mode: 'development',
  output: {
    filename: 'js/[name].js',
    chunkFilename: 'js/[name].js',
    cssFilename: 'styles/[name].css',
    cssChunkFilename: 'styles/[name].css',
  },
  devServer: {
    port: 7297,
    historyApiFallback: true,
  },
};
