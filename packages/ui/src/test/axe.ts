import axe from 'axe-core';

/**
 * Runs axe against a rendered container and fails with a readable list of violations.
 * Color contrast is skipped because jsdom doesn't compute styles; Storybook's a11y addon covers it.
 */
export async function expectNoA11yViolations(container: Element) {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  const summary = violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length} node(s))`);
  expect(summary).toEqual([]);
}
