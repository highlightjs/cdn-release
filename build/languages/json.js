/*! `json` grammar for Highlight.js v12.0.0-beta.2 */
var hljsGrammar = (function () {
  'use strict';

  const EXTENDED_NUMBER_RE = '([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity'; // 0x..., 0..., decimal, float

  const EXTENDED_NUMBER_MODE = {
    scope: 'number',
    match: EXTENDED_NUMBER_RE,
  };

  /*
  Language: JSON
  Description: JSON (JavaScript Object Notation) is a lightweight data-interchange format.
  Websites: http://www.json.org, https://www.json5.org
  Category: common, protocols, web
  */


  /** @type LanguageFn */
  function json(hljs) {
    // An attribute name: a quoted string immediately before a colon.
    const ATTRIBUTE = {
      scope: "attr",
      begin: /(("(\\.|[^\\"\n])*")|('(\\.|[^\\'\n])*'))(?=\s*:)/
    };

    const PUNCTUATION = {
      match: /[{}[\],:]/,
      scope: "punctuation"
    };

    const LITERALS = [
      "true",
      "false",
      "null"
    ];

    // Literals are matched as a mode (not just `keywords`) so they get a
    // wrapping `literal` scope around the inner keyword.
    const LITERAL = {
      scope: "literal",
      beginKeywords: LITERALS
    };

    return {
      name: "JSON",
      aliases: ["jsonc", "json5"],
      keywords: {
        literal: LITERALS
      },
      contains: [
        ATTRIBUTE,
        PUNCTUATION,
        hljs.modes.SINGLE_QUOTED_STRING,
        hljs.modes.DOUBLE_QUOTED_STRING,
        LITERAL,
        EXTENDED_NUMBER_MODE,
        hljs.modes.C_LINE_COMMENT,
        hljs.modes.C_BLOCK_COMMENT
      ]
    };
  }

  return json;

})();

export default hljsGrammar;
