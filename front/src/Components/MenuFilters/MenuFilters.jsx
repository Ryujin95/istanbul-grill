/* eslint-disable react/prop-types */
import { useLayoutEffect, useRef, useState } from 'react';

export default function MenuFilters({ categories, activeCategory, onChange, dockLeft = false }) {
  const groupRef = useRef(null);
  const [layout, setLayout] = useState(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const buttons = [...group.querySelectorAll('button')];
    const context = document.createElement('canvas').getContext('2d');
    let previousWidth;

    const fitFilters = () => {
      const style = getComputedStyle(group);
      const available = group.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
        - parseFloat(style.columnGap) * (buttons.length - 1);
      if (available === previousWidth) return;
      previousWidth = available;

      const buttonStyle = getComputedStyle(buttons[0]);
      context.font = `${buttonStyle.fontWeight} 15px ${buttonStyle.fontFamily}`;
      const measure = text => context.measureText(text).width + 1;
      const fullWidths = categories.map(category => measure(category.label));
      const textSpace = available - buttons.reduce((total, button) => {
        const css = getComputedStyle(button);
        return total + parseFloat(css.paddingLeft) + parseFloat(css.paddingRight)
          + parseFloat(css.borderLeftWidth) + parseFloat(css.borderRightWidth);
      }, 0);

      if (fullWidths.reduce((sum, width) => sum + width, 0) <= textSpace) {
        setLayout(window.matchMedia('(max-width: 768px)').matches
          ? { fontSize: 15, labels: categories.map(category => [category.label]), widths: fullWidths }
          : null);
        return;
      }

      // Choisit la coupure la plus équilibrée, sans abréger aucun intitulé.
      const labels = categories.map(category => {
        const words = category.label.split(' ');
        let lines = [category.label];
        let width = measure(category.label);
        for (let split = 1; split < words.length; split++) {
          const candidate = [words.slice(0, split).join(' '), words.slice(split).join(' ')];
          const candidateWidth = Math.max(...candidate.map(measure));
          if (candidateWidth < width) { lines = candidate; width = candidateWidth; }
        }
        return lines;
      });
      const widths = labels.map(lines => Math.max(...lines.map(measure)));
      const fontSize = Math.min(15, Math.floor(15 * textSpace / widths.reduce((sum, width) => sum + width, 0) * 10) / 10);
      setLayout({ fontSize, labels, widths });
    };

    const observer = new ResizeObserver(fitFilters);
    observer.observe(group);
    fitFilters();
    return () => observer.disconnect();
  }, [categories]);

  return (
    <div ref={groupRef} className={'category-buttons' + (dockLeft ? ' dock-left' : '')}>
      {categories.map((category, index) => (
        <button
          type="button"
          key={category.value}
          className={activeCategory === category.value ? 'active' : ''}
          aria-label={category.label}
          style={layout ? { fontSize: layout.fontSize + 'px', flexGrow: layout.widths[index], flexBasis: 0 } : undefined}
          onClick={() => onChange(category.value)}
        >
          {layout ? layout.labels[index].map((line, lineIndex) => (
            <span className="filter-label-line" key={lineIndex}>{line}</span>
          )) : category.label}
        </button>
      ))}
    </div>
  );
}
