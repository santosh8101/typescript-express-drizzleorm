import path from 'path';
import nodeExternals from 'webpack-node-externals';
export default {
  entry: './src/app.ts',
  // Target node environment, specifically modern Node.js versions supporting ESNext features
  target: 'node', 
  mode: 'production', // Use 'development' for development builds
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(process.cwd(), 'dist'),
    // Ensure the output is an ES module
    library: {
      type: 'module', 
    },
  },
  // Necessary for output.library.type: 'module'
  experiments: {
    outputModule: true,
  },
  externals: [ nodeExternals() ]
};
