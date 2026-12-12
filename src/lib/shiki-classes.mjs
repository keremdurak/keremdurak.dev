/**
 * Shiki writes colors as inline `style` attributes, which a strict CSP blocks.
 * This transformer turns them into classes; the colors live in src/styles/code.css.
 * It expects the `css-variables` theme, whose set of colors is fixed.
 */

const CLASS_BY_DECLARATION = {
  'font-style:italic': 'tok-italic',
  'font-weight:bold': 'tok-bold',
  'text-decoration:underline': 'tok-underline',
  'text-decoration:line-through': 'tok-strikethrough',
  'user-select:none': 'tok-no-select',
  // Handled for the whole block in CSS.
  'color:var(--astro-code-foreground)': null,
  'background-color:var(--astro-code-background)': null,
  'overflow-x:auto': null,
};

function toClass(declaration) {
  const token = declaration.match(/^color:var\(--astro-code-token-([a-z-]+)\)$/);
  if (token) return `tok-${token[1]}`;
  if (declaration in CLASS_BY_DECLARATION) return CLASS_BY_DECLARATION[declaration];
  // Fail the build instead of shipping a style that the browser would silently block.
  throw new Error(`Unsupported inline style from Shiki: "${declaration}". Add it to shiki-classes.mjs.`);
}

function replaceStyles(node) {
  if (node.type === 'element' && node.properties.style) {
    const classes = String(node.properties.style)
      .split(';')
      .map((declaration) => declaration.replace(/\s+/g, ''))
      .filter(Boolean)
      .map(toClass)
      .filter(Boolean);

    delete node.properties.style;
    if (classes.length > 0) {
      node.properties.class = [node.properties.class, ...classes].filter(Boolean).join(' ');
    }
  }
  node.children?.forEach(replaceStyles);
}

/** @type {import('shiki').ShikiTransformer} */
export const shikiClasses = {
  name: 'inline-styles-to-classes',
  root: replaceStyles,
};
