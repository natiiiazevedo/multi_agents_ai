import type { ReactNode } from "react";

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>;
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>;
  });
}

function isTableRow(line: string): boolean {
  const t = line.trim();
  return t.startsWith("|") && t.endsWith("|") && t.length > 1;
}

function isSeparatorRow(line: string): boolean {
  return /^\|?\s*:?-{1,}:?\s*(\|\s*:?-{1,}:?\s*)+\|?$/.test(line.trim());
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

/** Minimal markdown renderer covering what the agents actually produce: headers, bold, bullet lists, tables, hr, paragraphs. */
export function renderMarkdown(text: string): ReactNode {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={key}>
        {listBuffer.map((item, i) => (
          <li key={i}>{renderInline(item, `${key}-li-${i}`)}</li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const key = `b-${i}`;
    const trimmed = line.trim();

    if (isTableRow(line) && isSeparatorRow(lines[i + 1] ?? "")) {
      flushList(`${key}-pre`);
      const header = splitRow(line);
      const bodyRows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && isTableRow(lines[j])) {
        bodyRows.push(splitRow(lines[j]));
        j++;
      }
      blocks.push(
        <table key={key} className="md-table">
          <thead>
            <tr>
              {header.map((cell, ci) => (
                <th key={ci}>{renderInline(cell, `${key}-th-${ci}`)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{renderInline(cell, `${key}-td-${ri}-${ci}`)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
      i = j;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      flushList(`${key}-pre`);
      blocks.push(<hr key={key} />);
      i++;
      continue;
    }
    if (/^#{1,3}\s+/.test(trimmed)) {
      flushList(`${key}-pre`);
      const level = trimmed.match(/^#+/)![0].length;
      const content = trimmed.replace(/^#{1,3}\s+/, "");
      const Tag = (`h${Math.min(level + 3, 6)}` as unknown) as "h4" | "h5" | "h6";
      blocks.push(<Tag key={key}>{renderInline(content, key)}</Tag>);
      i++;
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      listBuffer.push(trimmed.replace(/^[-*]\s+/, ""));
      i++;
      continue;
    }
    flushList(`${key}-pre`);
    if (trimmed === "") {
      blocks.push(<div key={key} className="md-spacer" />);
    } else {
      blocks.push(<p key={key}>{renderInline(line, key)}</p>);
    }
    i++;
  }
  flushList("end");

  return blocks;
}
