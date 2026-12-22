const webpack = require('@nativescript/webpack');

module.exports = (env) => {
  webpack.init(env);

  // Compile .tsx through the same ts-loader rule as .ts; tsconfig.json's
  // `jsx` / `jsxImportSource` settings drive the JSX transform.
  webpack.chainWebpack((config) => {
    config.resolve.extensions.prepend('.tsx');
    config.module.rule('ts').test([/\.ts$/, /\.tsx$/]);
  });

  // Learn how to customize:
  // https://docs.nativescript.org/webpack

  return webpack.resolveConfig();
};
