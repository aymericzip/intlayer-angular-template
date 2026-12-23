/**
 * Webpack loader of the `?raw` imports. Its `pitch` answers with the text of
 * the file, so the loaders that compile `.ts` files never run on it.
 */
const { readFile } = require('node:fs/promises');

module.exports = (source) => source;

module.exports.pitch = async function rawSourcePitch() {
  this.addDependency(this.resourcePath);

  return readFile(this.resourcePath, 'utf8');
};
