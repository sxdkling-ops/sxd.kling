import { useEffect, useState } from "react";

export function useTypewriter(phrases, typingSpeed = 100, holdMs = 2000) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const currentPhrase = phrases[index % phrases.length];
    let timeout;

    if (text.length < currentPhrase.length) {
      timeout = setTimeout(() => setText(currentPhrase.slice(0, text.length + 1)), typingSpeed);
    } else {
      timeout = setTimeout(() => {
        setText("");
        setIndex((v) => v + 1);
      }, holdMs);
    }

    return () => clearTimeout(timeout);
  }, [text, index, phrases, typingSpeed, holdMs]);

  return text;
}
