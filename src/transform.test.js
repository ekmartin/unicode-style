import { ContentState, EditorState, RichUtils } from 'draft-js';
import { styleSelection } from './transform';

function toggle(state, style) {
  return styleSelection(state, RichUtils.toggleInlineStyle(state, style));
}

[
  ['FRAKTUR', 'CHIRZ', 'ℭℌℑℜℨ'],
  ['DOUBLE', 'CHNPQRZ', 'ℂℍℕℙℚℝℤ'],
  ['SCRIPT', 'C', '𝓒']
].forEach(([style, text, expected]) => {
  test('styles and restores ' + style + ' letters', () => {
    const state = EditorState.createWithContent(
      ContentState.createFromText(text)
    );
    const selected = EditorState.forceSelection(
      state,
      state.getSelection().merge({ focusOffset: text.length })
    );
    const styled = toggle(selected, style);
    expect(styled.getCurrentContent().getPlainText()).toBe(expected);
    expect(
      toggle(styled, style)
        .getCurrentContent()
        .getPlainText()
    ).toBe(text);
  });
});
