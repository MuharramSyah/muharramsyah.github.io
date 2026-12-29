"use client";

import { FadeUp, StaggerGroup, StaggerItem } from "@/libs/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { colors } from "@/config";
import { certifications } from "../data";
import { useIsMobile } from "../hooks/useIsMobile";

export function Certifications() {
  const isMobile = useIsMobile();
  const sectionPaddingY = isMobile ? "56px" : "80px";
  const columns = isMobile ? "1fr" : "1fr 1fr";

  return (
    <section
      id="certifications"
      style={{ padding: `${sectionPaddingY} 0`, borderTop: "1px solid rgba(38,38,38,0.12)" }}
    >
      <FadeUp>
        <SectionHeading split>Certifications</SectionHeading>
      </FadeUp>
      <StaggerGroup
        style={{
          display: "grid",
          gridTemplateColumns: columns,
          columnGap: 40,
          rowGap: 0,
        }}
      >
        {certifications.map((c) => (
          <StaggerItem key={c.name}>
            <div
              style={{
                borderTop: "1px solid rgba(38,38,38,0.12)",
                padding: "18px 0",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: colors.softBlack,
                  lineHeight: 1.3,
                }}
              >
                {c.name}
              </div>
              <div style={{ fontSize: 13, color: colors.gray }}>
                {c.issuer} · {c.issued}
                {c.expired ? ` · Expired ${c.expired}` : ""}
              </div>
              {c.credentialUrl && (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hov-op"
                  style={{
                    fontSize: 13,
                    color: colors.maroon,
                    marginTop: 2,
                    alignSelf: "flex-start",
                  }}
                >
                  Verify ↗
                </a>
              )}
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
