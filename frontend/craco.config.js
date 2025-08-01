const path = require('path');

module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      // Disable TypeScript checker to prevent memory issues
      const forkTsCheckerIndex = webpackConfig.plugins.findIndex(
        plugin => plugin.constructor.name === 'ForkTsCheckerWebpackPlugin'
      );
      
      if (forkTsCheckerIndex !== -1) {
        webpackConfig.plugins.splice(forkTsCheckerIndex, 1);
      }

      // Optimize memory usage
      webpackConfig.optimization = {
        ...webpackConfig.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
            },
          },
        },
      };

      // Reduce memory usage during development
      if (env === 'development') {
        webpackConfig.optimization.minimize = false;
        webpackConfig.devtool = 'eval-source-map';
      }

      return webpackConfig;
    },
  },
  devServer: {
    port: 3001,
  },
  typescript: {
    enableTypeChecking: false,
  },
};
