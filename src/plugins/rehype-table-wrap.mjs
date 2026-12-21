/**
 * Sätteri HAST plugin: wrap Markdown tables in a focusable, horizontally
 * scrollable container.
 *
 * With the wrapper, the table itself can stay `display: table; width: 100%`
 * so columns share the available width evenly, while wide tables scroll on
 * narrow screens instead of overflowing the page.
 */
const tableWrapPlugin = {
  name: "hnmt-table-wrap",
  element: {
    filter: ["table"],
    visit(node, ctx) {
      ctx.wrapNode(node, {
        type: "element",
        tagName: "div",
        properties: {
          className: ["docs-table-wrap"],
          tabIndex: 0,
        },
        children: [],
      });
    },
  },
};

export default tableWrapPlugin;
