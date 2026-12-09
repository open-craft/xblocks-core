/* eslint-env node */
/**
 * PROTOTYPE ONLY (throwaway branch `prototype/problem-nested-iframe`).
 *
 * Separate webpack config for the nested-iframe bridge. It is kept out of
 * webpack.config.js on purpose: that config's string-replace loader rewrites
 * legacy RequireJS/jQuery modules and must not touch these sources.
 */
const path = require('path');

module.exports = {
  context: __dirname,
  entry: {
    // PROTOTYPE: the LMS-side bridge for the nested-iframe mount. No React here on
    // purpose: the renderer lives in the child page, on the Learning site.
    ProblemIframeBridge: ['./static/js/react-iframe/bridge.js'],
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, '../public/js'),
  },
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', { targets: 'defaults' }],
              ['@babel/preset-react', { runtime: 'automatic' }],
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', { loader: 'css-loader', options: { url: false } }],
      },
      {
        // Paragon's barrel imports a few SVG assets (Avatar); inline them so the
        // prototype bundle stays self-contained.
        test: /\.(svg|png)$/,
        type: 'asset/inline',
      },
      {
        // Paragon's dist/utils/breakpoints.js imports its breakpoint map from
        // this SCSS module; compile only that module (no theme SCSS pipeline).
        test: /\.module\.scss$/,
        use: [
          { loader: 'css-loader', options: { modules: true, url: false } },
          'sass-loader',
        ],
      },
    ],
  },
  optimization: {
    minimize: false,
  },
  mode: 'development',
  devtool: 'source-map',
};
