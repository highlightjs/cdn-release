/*! `clojure-repl` grammar for Highlight.js v12.0.0-beta.2 */
var hljsGrammar = (function () {
  'use strict';

  /*
  Language: Clojure REPL
  Description: Clojure REPL sessions
  Author: Ivan Sagalaev <maniac@softwaremaniacs.org>
  Requires: clojure.js
  Website: https://clojure.org
  Category: lisp
  */

  const INPUT_LINE = {
    // Namespace prompts, bare prompts, and indented #_=> continuation prompts.
    begin: /^(?:[\w.-]+|\s*#_)?=>/,
    beginScope: "meta.prompt",
    end: /$/,
    subLanguage: "clojure"
  };

  /** @type LanguageFn */
  function clojureRepl() {
    return {
      name: "Clojure REPL",
      contains: [INPUT_LINE]
    };
  }

  return clojureRepl;

})();

export default hljsGrammar;
