/* global hexo */
'use strict';

// Convert fenced ```mermaid blocks into <pre class="mermaid"> before Hexo's
// highlight.js turns unknown language "mermaid" into "highlight plaintext".
// Using <pre> (a CommonMark Type 1 HTML block) preserves blank lines and
// Mermaid tokens such as *--, ..>, and <|-- through Markdown rendering.
// Priority 9 runs before Hexo's built-in backtick_code_block filter (priority 10).
hexo.extend.filter.register('before_post_render', function (data) {
  var mermaidConfig = hexo.theme.config.mermaid;
  var enabled = mermaidConfig === undefined
    || mermaidConfig === true
    || (typeof mermaidConfig === 'object' && mermaidConfig !== null && mermaidConfig.enable !== false);
  if (!enabled || !data || typeof data.content !== 'string') return data;

  data.content = data.content.replace(
    /^```mermaid[ \t]*\r?\n([\s\S]*?)^```[ \t]*$/gm,
    function (_, code) {
      var escaped = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return '<pre class="mermaid">' + escaped.trim() + '</pre>';
    }
  );

  return data;
}, 9);
