/*! `asp-vbscript` grammar for Highlight.js v12.0.0-beta.2 */
var hljsGrammar = (function () {
  'use strict';

  /*
  Language: Classic ASP (VBScript)
  Aliases: vbscript-html
  Requires: xml.js, vbscript.js
  Author: Ivan Sagalaev <maniac@softwaremaniacs.org>
  Description: Classic ASP (Active Server Pages) with VBScript inside <% ... %> blocks
  Website: https://en.wikipedia.org/wiki/Classic_ASP
  Category: scripting
  */

  const SCRIPT_BLOCK = {
    begin: /<%/,
    end: /%>/,
    subLanguage: "vbscript"
  };

  function aspVbscript() {
    return {
      name: "Classic ASP (VBScript)",
      aliases: ["vbscript-html"],
      subLanguage: "xml",
      contains: [SCRIPT_BLOCK]
    };
  }

  return aspVbscript;

})();

export default hljsGrammar;
