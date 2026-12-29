import type { Project } from "@/components/portfolio/types";
import type { ReactNode } from "react";
import { colors } from "@/config";

type Props = {
  project: Project;
};

type Block =
  | { kind: "heading"; text: string }
  | { kind: "para"; text: string }
  | { kind: "list"; ordered: boolean; items: { marker: string; text: string }[] };

function isHeading(line: string): boolean {
  const words = line.split(/\s+/).length;
  if (line.length > 56 || words > 6) return false;
  if (!/^[A-Za-z]/.test(line)) return false;
  return /:$/.test(line) || !/[.!?]/.test(line);
}

function renderInline(text: string, allowDash: boolean): ReactNode {
  const labelColon = text.match(
    /^([A-Za-z0-9][A-Za-z0-9 +%&/()\-]{0,44}?:)\s+([\s\S]*)$/
  );
  if (labelColon) {
    return (
      <>
        <strong style={{ fontWeight: 650 }}>{labelColon[1]}</strong>{" "}
        {labelColon[2]}
      </>
    );
  }
  if (allowDash) {
    const labelDash = text.match(/^(.{2,40}?)\s+[—–]\s+([\s\S]*)$/);
    if (labelDash) {
      return (
        <>
          <strong style={{ fontWeight: 650 }}>{labelDash[1]}</strong> —{" "}
          {labelDash[2]}
        </>
      );
    }
  }
  return text;
}

function parseOverview(src: string): Block[] {
  const raw = src
    .split(/\n{2,}/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const blocks: Block[] = [];
  const pushItem = (ordered: boolean, item: { marker: string; text: string }) => {
    const last = blocks[blocks.length - 1];
    if (last && last.kind === "list" && last.ordered === ordered) {
      last.items.push(item);
    } else {
      blocks.push({ kind: "list", ordered, items: [item] });
    }
  };
  for (const b of raw) {
    const numbered = b.match(/^\(?(\d+)[).]\s*([\s\S]*)$/);
    const bulleted = b.match(/^[-–•]\s+([\s\S]*)$/);
    if (numbered) {
      pushItem(true, { marker: numbered[1], text: numbered[2] });
    } else if (bulleted) {
      pushItem(false, { marker: "•", text: bulleted[1] });
    } else if (isHeading(b)) {
      blocks.push({ kind: "heading", text: b.replace(/:$/, "") });
    } else {
      blocks.push({ kind: "para", text: b });
    }
  }
  return blocks;
}

function Overview({ text }: { text: string }) {
  const blocks = parseOverview(text);
  return (
    <div style={{ maxWidth: 720 }}>
      {blocks.map((block, i) => {
        if (block.kind === "heading") {
          return (
            <h2
              key={i}
              style={{
                margin: i === 0 ? 0 : "34px 0 0",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: colors.softBlack,
              }}
            >
              {block.text}
            </h2>
          );
        }
        if (block.kind === "list") {
          return (
            <ul
              key={i}
              style={{
                listStyle: "none",
                margin: i === 0 ? 0 : "16px 0 0",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {block.items.map((item, j) => (
                <li
                  key={j}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "28px 1fr",
                    alignItems: "baseline",
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "rgba(38,38,38,0.85)",
                  }}
                >
                  <span
                    style={{
                      color: colors.maroon,
                      fontWeight: 700,
                      fontSize: block.ordered ? 14 : 20,
                      lineHeight: block.ordered ? 1.9 : 1.4,
                    }}
                  >
                    {item.marker}
                  </span>
                  <span>{renderInline(item.text, true)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p
            key={i}
            style={{
              margin: i === 0 ? 0 : "16px 0 0",
              fontSize: 17,
              lineHeight: 1.75,
              color: "rgba(38,38,38,0.85)",
            }}
          >
            {renderInline(block.text, false)}
          </p>
        );
      })}
    </div>
  );
}

export function ProjectDetail({ project }: Props) {
  return (
    <article style={{ color: colors.softBlack }}>
      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 12,
          alignItems: "center",
        }}
      >
        {project.tags.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: colors.maroon,
            }}
          >
            {t}
          </span>
        ))}
        <span style={{ fontSize: 12, color: colors.gray }}>· {project.year}</span>
      </div>

      <h1
        style={{
          margin: 0,
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}
      >
        {project.title}
      </h1>

      <div
        style={{
          marginTop: 32,
          width: "100%",
          aspectRatio: "16/9",
          borderRadius: 10,
          background: project.image
            ? `url(${project.image}) center/cover`
            : "repeating-linear-gradient(135deg, rgba(38,38,38,0.06) 0px, rgba(38,38,38,0.06) 2px, transparent 2px, transparent 12px)",
          border: "1px solid rgba(38,38,38,0.12)",
          display: project.image ? "block" : "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!project.image && (
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 12,
              color: "rgba(38,38,38,0.5)",
            }}
          >
            {project.title.toLowerCase().replace(/\s+/g, "-")}.png
          </span>
        )}
      </div>

      <div style={{ marginTop: 40 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: colors.gray,
            marginBottom: 12,
          }}
        >
          About this project
        </div>
        <Overview text={project.overview ?? project.blurb} />
      </div>

      {project.stack && project.stack.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: colors.gray,
              marginBottom: 12,
            }}
          >
            Skills & Tools
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {project.stack.map((s) => (
              <span
                key={s}
                style={{
                  fontSize: 13,
                  padding: "6px 12px",
                  borderRadius: 999,
                  background: "rgba(38,38,38,0.06)",
                  color: colors.softBlack,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {project.links &&
        (project.links.code || project.links.demo || project.links.paper) && (
          <div
            style={{
              marginTop: 40,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  padding: "12px 22px",
                  borderRadius: 4,
                  background: colors.maroon,
                  color: colors.paleRose,
                  textDecoration: "none",
                }}
              >
                View live demo →
              </a>
            )}
            {project.links.code && (
              <a
                href={project.links.code}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  padding: "12px 22px",
                  borderRadius: 4,
                  border: `1px solid ${colors.softBlack}`,
                  color: colors.softBlack,
                  textDecoration: "none",
                }}
              >
                View source →
              </a>
            )}
            {project.links.paper && (
              <a
                href={project.links.paper}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  padding: "12px 22px",
                  borderRadius: 4,
                  border: `1px solid ${colors.softBlack}`,
                  color: colors.softBlack,
                  textDecoration: "none",
                }}
              >
                Read paper →
              </a>
            )}
          </div>
        )}
    </article>
  );
}
