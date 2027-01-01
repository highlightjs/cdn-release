/*! `plaintext` grammar for Highlight.js v12.0.0-beta.2 */
var hljsGrammar = (function () {
  'use strict';

  /*
  Language: Plain text
  Author: Egor Rogov (e.rogov@postgrespro.ru)
  Description: Plain text without any highlighting.
  Category: common
  */

  function plaintext() {
    return {
      name: "Plain text",
      aliases: [
        "text",
        "txt"
      ]
    };
  }

  return plaintext;

})();

export default hljsGrammar;
