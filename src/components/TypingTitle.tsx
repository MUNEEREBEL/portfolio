import { useEffect, useState } from 'react';

interface TypingTitleProps {
  text: string;
}

export function TypingTitle({ text }: TypingTitleProps) {
  const [displayed, setDisplayed] = useState(text.slice(0, 12));

  useEffect(() => {
    let idx = 12;
    const interval = setInterval(() => {
      idx += 2;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [text]);

  const lastSpace = displayed.lastIndexOf(' ');
  const prefix = lastSpace >= 0 ? displayed.slice(0, lastSpace + 1) : '';
  const lastWord = lastSpace >= 0 ? displayed.slice(lastSpace + 1) : displayed;

  return (
    <h1 className="relative mt-4 text-[clamp(1.45rem,4.3vw,3.6rem)] leading-[1.15] font-bold tracking-[-0.03em]">
      <span className="invisible select-none" aria-hidden="true">
        {text}|
      </span>
      <span className="absolute inset-0">
        {prefix}
        <span className="whitespace-nowrap">
          {lastWord}
          <span className="animate-cursor ml-0.5 font-normal text-[#fd551d]">
            |
          </span>
        </span>
      </span>
    </h1>
  );
}
