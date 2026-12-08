// Small builders for Decap CMS field definitions, so the editor config reads like the page.
export const str = (name, label, hint) => ({ label, name, widget: 'string', ...(hint ? { hint } : {}) });
export const txt = (name, label, hint) => ({ label, name, widget: 'text', ...(hint ? { hint } : {}) });
export const section = (name, label, fields, hint) => ({
  label,
  name,
  widget: 'object',
  collapsed: false,
  ...(hint ? { hint } : {}),
  fields,
});
const listBase = (name, label, hint, opts) => ({
  label,
  name,
  widget: 'list',
  collapsed: true,
  ...(hint ? { hint } : {}),
  ...opts,
});
/** A list whose items are tied to fixed links, photos or form values by position: wording only. */
export const fixedList = (name, label, inner, hint) => ({
  ...listBase(name, label, hint ?? 'Edit the wording only. The number and order of items are fixed because each one is tied to a link, photo or form value.', {
    allow_add: false,
    allow_remove: false,
    allow_reorder: false,
  }),
  ...inner,
});
/** A fixed-length list that can be reordered (nothing is tied to position). */
export const cardList = (name, label, inner, hint) => ({
  ...listBase(name, label, hint ?? 'Edit or reorder the items. The number of items is fixed so the layout keeps its shape.', {
    allow_add: false,
    allow_remove: false,
  }),
  ...inner,
});
/** A list the owner may add to, remove from and reorder. */
export const openList = (name, label, inner, hint, singular) => ({
  ...listBase(name, label, hint, singular ? { label_singular: singular } : {}),
  ...inner,
});
// Lists of single lines are short, so they open expanded.
export const one = (field) => ({ field, collapsed: false });
export const many = (fields, summary) => ({ fields, ...(summary ? { summary } : {}) });
export const titleText = (titleLabel = 'Title', textLabel = 'Text') => many([str('title', titleLabel), txt('text', textLabel)], '{{fields.title}}');
export const LINK_HINT = 'Put [square brackets] around the words that should be the link. The link destination is fixed.';
export const seo = (path) =>
  section('seo', 'Search results (not shown on the page)', [
    str('title', 'Browser tab and Google title', `Shown in the browser tab and search results for ${path}. Aim for 60 characters or fewer.`),
    txt('description', 'Google description', 'The summary under the title in search results. Aim for 155 characters or fewer.'),
  ]);
