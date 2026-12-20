// Some sections use a bold line as a small title. This exposes those lines as
// headings to assistive technology without changing how they look.
export function labelHeadings() {
  return (tree: any) => {
    let level = 1;

    for (const node of tree.children) {
      if (node.type !== 'element') continue;

      const heading = /^h([1-6])$/.exec(node.tagName);
      if (heading) {
        level = Number(heading[1]);
        continue;
      }

      if (node.tagName !== 'p') continue;

      const content = node.children.filter(
        (child: any) => child.type !== 'text' || child.value.trim() !== ''
      );
      if (content.length === 1 && content[0].tagName === 'strong') {
        node.properties = {
          ...node.properties,
          role: 'heading',
          ariaLevel: String(Math.min(level + 1, 6)),
        };
      }
    }
  };
}
