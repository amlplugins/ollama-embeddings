/**
 * @amlplugins/ollama-embeddings
 *
 * Thin namespaced re-export of the native ollama SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Ollama Embeddings — local embedding generation via nomic-embed-text, mxbai-embed-large, all-minilm.
 */

import * as _sdk from "ollama";
export * from "ollama";
export { _sdk as sdk };
export default _sdk;
