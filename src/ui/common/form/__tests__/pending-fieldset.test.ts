// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';

import { findFocusTarget } from '@/ui/common/form/pending-fieldset';

const renderFieldset = (html: string) => {
  const fieldset = document.createElement('fieldset');
  fieldset.innerHTML = html;
  document.body.append(fieldset);
  return fieldset;
};

const byId = (id: string) => document.getElementById(id)!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('findFocusTarget', () => {
  it('picks the first field with an error over the last focused one', () => {
    const fieldset = renderFieldset(`
      <input id="name" />
      <input id="email" aria-invalid="true" />
      <input id="password" aria-invalid="true" />
    `);

    expect(findFocusTarget(fieldset, byId('name'))).toBe(byId('email'));
  });

  it('picks the item in the tab order of a group with an error', () => {
    const fieldset = renderFieldset(`
      <input id="search" />
      <div role="radiogroup" aria-invalid="true">
        <button id="first" tabindex="-1"></button>
        <button id="selected"></button>
      </div>
    `);

    expect(findFocusTarget(fieldset, byId('search'))).toBe(byId('selected'));
  });

  it('falls back to the last focused element if the error has no focusable item', () => {
    const fieldset = renderFieldset(`
      <input id="name" />
      <div aria-invalid="true"></div>
    `);

    expect(findFocusTarget(fieldset, byId('name'))).toBe(byId('name'));
  });

  it('returns the last focused element when there are no errors', () => {
    const fieldset = renderFieldset(`
      <input id="name" />
      <button id="save"></button>
    `);

    expect(findFocusTarget(fieldset, byId('save'))).toBe(byId('save'));
  });

  it('picks the first enabled element if the last focused one is disabled', () => {
    const fieldset = renderFieldset(`
      <input id="search" tabindex="-1" />
      <input id="disabled" disabled />
      <input id="name" />
      <button id="save" disabled></button>
    `);

    expect(findFocusTarget(fieldset, byId('save'))).toBe(byId('name'));
  });

  it('picks the first enabled element if the last focused one is gone', () => {
    const fieldset = renderFieldset(`
      <input id="name" />
      <button id="save"></button>
    `);
    const save = byId('save');
    save.remove();

    expect(findFocusTarget(fieldset, save)).toBe(byId('name'));
  });

  it('picks the first enabled element if nothing was focused', () => {
    const fieldset = renderFieldset(`<input id="name" /><input id="email" />`);

    expect(findFocusTarget(fieldset, null)).toBe(byId('name'));
  });
});
