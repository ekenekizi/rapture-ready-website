import { Fragment, type ReactNode } from "react";
import type { BookBlock } from "@/lib/books/rapture-ready";
import type { BookHighlight } from "@/lib/highlights";
import { getBookTextPieces } from "@/lib/book-formatting";

export function BookPassage({
  block,
  highlights,
}: {
  block: BookBlock;
  highlights: BookHighlight[];
}) {
  return (
    <>
      {getBookTextPieces(block, highlights).map((piece) => {
        let text: ReactNode = piece.text;
        if (piece.bold) text = <strong>{text}</strong>;
        if (piece.italic) text = <em>{text}</em>;
        const className = [
          piece.family === "sans" ? "book-font-sans" : "",
          piece.size === "small"
            ? "book-text-small"
            : piece.size === "large"
              ? "book-text-large"
              : "",
        ]
          .filter(Boolean)
          .join(" ");
        if (className) text = <span className={className}>{text}</span>;
        return piece.highlighted ? (
          <mark key={piece.start} className="reader-highlight">
            {piece.anchors.map((id) => (
              <span
                key={id}
                id={`highlight-${id}`}
                className="highlight-anchor"
                aria-hidden="true"
              />
            ))}
            {text}
          </mark>
        ) : (
          <Fragment key={piece.start}>{text}</Fragment>
        );
      })}
    </>
  );
}
