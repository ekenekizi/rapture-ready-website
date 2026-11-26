import type { BookBlock } from "@/lib/books/rapture-ready";
import { getHighlightPieces, type BookHighlight } from "@/lib/highlights";

// Split at both original typography and saved highlight boundaries. Offsets always
// refer to the unchanged plain text, so existing device highlights still resolve.
export function getBookTextPieces(
  block: BookBlock,
  highlights: BookHighlight[],
) {
  const formats = (block.formatting ?? []).filter(
    (range) =>
      Number.isInteger(range.start) &&
      Number.isInteger(range.end) &&
      range.start >= 0 &&
      range.end > range.start &&
      range.end <= block.text.length,
  );
  return getHighlightPieces(block.id, block.text, highlights).flatMap(
    (piece) => {
      const end = piece.start + piece.text.length;
      const boundaries = [
        ...new Set([
          piece.start,
          end,
          ...formats
            .flatMap((range) => [range.start, range.end])
            .filter((offset) => offset > piece.start && offset < end),
        ]),
      ].sort((a, b) => a - b);
      return boundaries.slice(0, -1).map((start, index) => {
        const next = boundaries[index + 1];
        const format = formats.find(
          (range) => range.start <= start && range.end >= next,
        );
        return {
          start,
          text: block.text.slice(start, next),
          highlighted: piece.highlighted,
          anchors: start === piece.start ? piece.anchors : [],
          italic: format?.italic ?? false,
          bold: format?.bold ?? false,
          family: format?.family,
          size: format?.size,
        };
      });
    },
  );
}
