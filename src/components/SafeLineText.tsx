import { Fragment } from 'react';

interface SafeLineTextProps {
  text: string;
}

/**
 * Prevents balanced headings from breaking hyphenated terms like `Wi-Fi` across lines
 * while keeping normal text searchable and copyable.
 */
export function SafeLineText({ text }: SafeLineTextProps) {
  const parts = text.split(/(Wi-Fi)/g);
  if (parts.length === 1) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, index) =>
        part === 'Wi-Fi' ? (
          <span key={index} className="whitespace-nowrap">
            Wi-Fi
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  );
}
