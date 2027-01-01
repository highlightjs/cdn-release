/*! `clean` grammar for Highlight.js v12.0.0-beta.2 */
var hljsGrammar = (function () {
  'use strict';

  /*
  Language: Clean
  Category: functional
  Website: http://clean.cs.ru.nl
  */

  /** @type LanguageFn */
  function clean(hljs) {
    const KEYWORDS = [
      "as",
      "case",
      "ccall",
      "class",
      "code",
      "definition",
      "derive",
      "export",
      "foreign",
      "from",
      "generic",
      "if",
      "implementation",
      "import",
      "in",
      "infix",
      "infixl",
      "infixr",
      "inline",
      "instance",
      "let",
      "module",
      "of",
      "otherwise",
      "qualified",
      "special",
      "stdcall",
      "system",
      "where",
      "with"
    ];
    return {
      name: "Clean",
      aliases: [
        "icl",
        "dcl"
      ],
      keywords: {
        keyword: KEYWORDS,
        built_in: [
          "Bool",
          "Char",
          "Int",
          "Real"
        ],
        literal: [
          "False",
          "True"
        ]
      },
      contains: [
        hljs.modes.C_LINE_COMMENT,
        hljs.modes.C_BLOCK_COMMENT,
        hljs.modes.SINGLE_QUOTED_STRING,
        hljs.modes.DOUBLE_QUOTED_STRING,
        hljs.modes.C_NUMBER
      ]
    };
  }

  return clean;

})();

export default hljsGrammar;
