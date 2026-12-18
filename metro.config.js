const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const { sourceExts } = config.resolver;

config.transformer.babelTransformerPath = require.resolve('react-native-sass-transformer');
config.resolver.sourceExts = [...sourceExts, 'scss', 'sass'];

module.exports = config;
