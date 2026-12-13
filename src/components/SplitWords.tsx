import { Fragment } from 'react';

interface SplitWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
}

/**
 * Splits a phrase into individually masked word spans for staggered GSAP line/word reveals,
 * while exposing an uninterrupted string via `sr-only` for screen readers & accessibility trees.
 */
export function SplitWords({
  text,
  className = '',
  wordClassName = '',
}: SplitWordsProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={`inline ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline">
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden align-bottom py-[0.04em] -my-[0.04em] leading-[inherit]">
              <span className={`split-word inline-block will-change-transform ${wordClassName}`}>
                {word}
              </span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
