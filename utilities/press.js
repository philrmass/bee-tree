export function press(action) {
  return {
    onPointerDown: (e) => e.button === 0 && action(),
    onClick: (e) => e.detail === 0 && action(),
  };
}
