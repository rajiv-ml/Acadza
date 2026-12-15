import React from 'react';

interface HeadingProps {
  plain: string;
  accent: string;
  plainAfter?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

/**
 * Signature Acadza headline pattern: dark heading (#121212) with one orange keyword (#E1671B).
 */
export const Heading: React.FC<HeadingProps> = ({
  plain,
  accent,
  plainAfter,
  as = 'h2',
  className = '',
}) => {
  const Tag = as;
  const sizeDefault =
    as === 'h1'
      ? 'text-2xl sm:text-3xl font-extrabold tracking-tight'
      : as === 'h2'
        ? 'text-xl sm:text-2xl font-extrabold tracking-tight'
        : 'text-lg font-extrabold tracking-tight';

  return (
    <Tag className={`text-[#121212] leading-tight ${sizeDefault} ${className}`}>
      {plain ? `${plain} ` : null}
      <span className="text-[#E1671B]">{accent}</span>
      {plainAfter ? ` ${plainAfter}` : null}
    </Tag>
  );
};
