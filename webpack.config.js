// @ts-check
/** @typedef {import('webpack').Configuration} WebpackConfig */

const path = require('node:path');
const { ProgressPlugin } = require('webpack');
const { merge } = require('webpack-merge');

const Paths = require('./webpack/utils/paths');
const devConfig = require('./webpack/dev.config');
const prodConfig = require('./webpack/prod.config');

const isDevEnv = process.env.NODE_ENV === 'development';

/** @type WebpackConfig */
const baseConfig = {
  context: Paths.rootDir,
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      Assets: path.resolve(Paths.srcDir, 'assets'),
    },
  },
  entry: {
    index: path.resolve(Paths.srcDir, 'index.html'),
  },
  output: {
    path: Paths.outDir,
    htmlFilename: '[name].html',
    publicPath: 'auto',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /(?:node_modules)/,
        loader: 'babel-loader',
      },
      {
        test: /\.s?css$/,
        type: 'css/auto',
        use: ['postcss-loader', 'sass-loader'],
      },
      {
        test: /\.svg$/i,
        type: 'asset/resource',
        generator: {
          filename: isDevEnv ? '[name][ext]' : 'images/[name]-[contenthash][ext][query]',
        },
      },
      {
        // favicon
        test: /\.png$/i,
        type: 'asset/resource',
        generator: {
          filename: '[name][ext]',
        },
      },
    ],
  },
  plugins: [new ProgressPlugin()],
  experiments: {
    // Use HTML files as entry points
    html: true,
    // Native CSS support, stylesheets are linked from the HTML entry
    css: true,
  },
  optimization: {
    runtimeChunk: 'single',
    splitChunks: {
      cacheGroups: {
        commons: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all',
          maxSize: 240000, // 240kb
        },
      },
    },
    moduleIds: 'deterministic',
    chunkIds: 'deterministic',
  },
};

module.exports = merge(baseConfig, isDevEnv ? devConfig : prodConfig);
