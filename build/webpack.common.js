const fs = require('fs');
const path = require('path');
const webpack = require('webpack');
const AutoInjectCssWebpackPlugin = require('@kdcloudjs/auto-inject-css-webpack-plugin');
const KwcWebpackPlugin = require('@kdcloudjs/kwc-webpack-plugin');

const CopyPlugin = require('copy-webpack-plugin')

const serverConfig = require('../server/config.js')

const { isvId, moduleId, schemaId, localServer } = serverConfig

const injectCssFiles = [
  path.resolve(__dirname, '../node_modules/@kdcloudjs/kingdee-base-components/dist/index.css')
];
const existingInjectCssFiles = injectCssFiles.filter(file => fs.existsSync(file));

module.exports = {
    module: {
      rules: [
        {
          test: /\.(png|jpg|gif|svg|jpeg)$/i,
          type: 'asset/inline' // This will convert images to base64
        }
      ]
    },
    output: {
      path: path.resolve(__dirname, '../dist'),
      filename: 'index.js',
      clean: true,
      chunkFilename: 'js/[name].[contenthash].js'
    },
  
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../src'), // 将 '@' 映射到 'src' 目录
        'kingdee': '@kdcloudjs/kwc-shared-utils'
      }
    },
  
    optimization:  {
      sideEffects: true, // 启用副作用处理
      splitChunks: {
        chunks: 'async',
        minSize: 20000,       // 小于 20KB 不会被拆出来
        maxSize: 1000000     // 超过 1MB 才会强制拆
      }
    },
  
    plugins: [
      ...(existingInjectCssFiles.length > 0
      ? [new AutoInjectCssWebpackPlugin({ files: existingInjectCssFiles })]
      : []),
      new KwcWebpackPlugin(),
      new webpack.NormalModuleReplacementPlugin(/^kd\/(.*)$/, (resource) => {
        const match = resource.request.match(/^kd\/(.*)$/);
        if (match) {
          resource.request = path.resolve(
            __dirname,
            `../node_modules/@kdcloudjs/kingdee-base-components/dist/src/modules/kd/${match[1]}/${match[1]}.js`
          );
        }
      }),
      new CopyPlugin({
        patterns: [
          {
            from: path.resolve(__dirname, '../public'),
            to: path.resolve(__dirname, '../dist'),
            noErrorOnMissing: true,
          },
          {
            from: path.resolve(__dirname, '../static'),
            to: path.resolve(__dirname, '../dist'),
            noErrorOnMissing: true,
          },
          {
            from: path.resolve(__dirname, '../dist'),
            to: path.join(
              path.resolve(__dirname, '../server'),
              'isv',
              isvId,
              moduleId,
              schemaId
            ),
            noErrorOnMissing: true,
          },
        ],
      }),
    ]
};