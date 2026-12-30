/*! `profile` grammar for Highlight.js v12.0.0-beta.1 */
var hljsGrammar = (function () {
  'use strict';

  /*
  Language: Python profiler
  Description: Python profiler results
  Author: Brian Beck <exogen@gmail.com>
  */

  function profile(hljs) {
    return {
      name: 'Python profiler',
      contains: [
        hljs.C_NUMBER_MODE,
        {
          begin: /[a-zA-Z_][\da-zA-Z_]+\.[\da-zA-Z_]{1,3}/,
          end: ':',
          excludeEnd: true
        },
        {
          begin: /^\s*(ncalls|tottime|cumtime)/,
          end: '$',
          keywords: 'ncalls tottime cumtime filename percall lineno function',
          contains: [
            { match: /[:()]/, scope: "punctuation" }
          ]
        },
        {
          match: /function calls(?=\s)/,
        },
        hljs.APOS_STRING_MODE,
        hljs.QUOTE_STRING_MODE,
        {
          match: [
            /\(/,
            /.*?/,
            /\)$/
          ],
          scope: {
            2: "string"
          },
        }
      ]
    };
  }

  return profile;

})();

export default hljsGrammar;
