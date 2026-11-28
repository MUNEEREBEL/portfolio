import { useEffect, useState } from 'react';

interface TypingTitleProps {
  text: string;
}

export function TypingTitle({ text }: TypingTitleProps) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let idx = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const delay = setTimeout(() => {
      interval = setInterval(() => {
        idx += 1;
        setDisplayed(text.slice(0, idx));
        if (idx >= text.length && interval) {
          clearInterval(interval);
        }
      }, 45);
    }, 600);

    return () => {
      clearTimeout(delay);
      if (interval) clearInterval(interval);
    };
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
