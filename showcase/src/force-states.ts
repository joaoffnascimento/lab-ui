// Copies every :hover and :focus-visible rule to an attribute selector, so the states can be shown at rest
// with the real styles instead of a second set that would drift.
function forced(cssText: string): string {
  return cssText.replaceAll(':hover', '[data-force="hover"]').replaceAll(':focus-visible', '[data-force="focus"]');
}

function mirrorGroup(group: CSSStyleSheet | CSSGroupingRule): void {
  // Backwards, so that inserting after a rule does not move the ones still to be visited.
  for (let index = group.cssRules.length - 1; index >= 0; index -= 1) {
    const rule = group.cssRules[index];
    if (rule instanceof CSSStyleRule && /:(?:hover|focus-visible)/.test(rule.selectorText)) {
      group.insertRule(forced(rule.cssText), index + 1);
    } else if (rule instanceof CSSGroupingRule) {
      mirrorGroup(rule);
    }
  }
}

export function mirrorStates(): void {
  for (const sheet of document.styleSheets) {
    mirrorGroup(sheet);
  }
}
