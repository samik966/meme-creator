const path = require(`path`)
const CompressionPlugin = require('compression-webpack-plugin')
const zlib = require('zlib')
const { whenProd } = require('@craco/craco')

module.exports = {
  webpack: {
    alias: {
      '@': path.resolve(__dirname, './src')
    },
    plugins: [
      ...whenProd(() => [
        new CompressionPlugin({
          filename: '[path][base].br[query]',
          algorithm: 'brotliCompress',
          test: /\.(js|css|html|svg)$/,
          threshold: 10240,
          minRatio: 0.8,
          compressionOptions: {
            params: {
              [zlib.constants.BROTLI_PARAM_QUALITY]: 11
            }
          }
        }),
        new CompressionPlugin({
          filename: '[path][base].gz[query]',
          algorithm: 'gzip',
          test: /\.(js|css|html|svg)$/,
          threshold: 10240,
          minRatio: 0.8
        })
      ], [])
    ]
  }
}
