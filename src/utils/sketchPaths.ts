export function checkboxPath(size: number) {
  const edge = size - 3;
  return `M2.5 3.5 C6 2.2 ${edge - 5} 2.7 ${edge} 3.2 C${edge + 1.4} 7 ${edge + 0.8} ${edge - 4} ${edge - 0.3} ${edge} C${edge - 4} ${edge + 1.1} 6 ${edge + 0.4} 3.2 ${edge - 0.4} C2.1 ${edge - 5} 1.6 8 2.5 3.5 Z`;
}

export function checkPath(size: number) {
  return `M${size * 0.25} ${size * 0.52} C${size * 0.38} ${size * 0.65} ${size * 0.42} ${size * 0.72} ${size * 0.5} ${size * 0.75} C${size * 0.62} ${size * 0.55} ${size * 0.72} ${size * 0.36} ${size * 0.84} ${size * 0.24}`;
}

export function starPath(size: number) {
  const c = size / 2;
  return `M${c} 2.5 L${c + 3.2} ${c - 2} L${size - 2.6} ${c - 1.2} L${c + 4.1} ${c + 2.1} L${c + 5.2} ${size - 3} L${c} ${size - 5.1} L${c - 5.2} ${size - 3} L${c - 4.1} ${c + 2.1} L2.6 ${c - 1.2} L${c - 3.2} ${c - 2} Z`;
}
