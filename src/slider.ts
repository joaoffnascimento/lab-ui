/** Keeps the filled part of a `lab-slider` in step with its value. Call the result after setting it in code. */
export function bindSlider(input: HTMLInputElement): () => void {
  const update = () => {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const ratio = max > min ? (Number(input.value) - min) / (max - min) : 0;
    input.style.setProperty('--lab-value', `${ratio * 100}%`);
  };
  input.addEventListener('input', update);
  update();
  return update;
}
