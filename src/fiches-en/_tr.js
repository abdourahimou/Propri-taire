// Translate the labels of a French sheet diagram, keeping its geometry unchanged.
// pairs: [french, english]. 'aria:' prefix targets the aria-label. Fails loudly on a missing label.
module.exports = function tr(svg, pairs) {
  for (const [fr, en] of pairs) {
    if (fr.startsWith('aria:')) {
      const a = `aria-label="${fr.slice(5)}"`;
      if (!svg.includes(a)) throw new Error(`aria-label not found: ${fr}`);
      svg = svg.split(a).join(`aria-label="${en}"`);
      continue;
    }
    const needle = fr.includes('<') ? fr : `>${fr}<`;
    if (!svg.includes(needle)) throw new Error(`label not found: ${fr}`);
    svg = svg.split(needle).join(fr.includes('<') ? en : `>${en}<`);
  }
  return svg;
};
