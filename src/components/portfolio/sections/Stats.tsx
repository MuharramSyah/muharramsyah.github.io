"use client";

import { motion } from "framer-motion";
import { colors } from "@/config";
import { useIsMobile } from "../hooks/useIsMobile";

const stats = [
  { value: "6+", label: "Years in AI / ML" },
  { value: "3", label: "Core AI domains" },
  { value: "30B+", label: "Parameter VLMs served" },
  { value: "10+", label: "Production ML systems" },
];

export function Stats() {
  const isMobile = useIsMobile();
  const sectionPaddingY = isMobile ? "40px" : "56px";

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        padding: `${sectionPaddingY} 0`,
        borderTop: "1px solid rgba(38,38,38,0.12)",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
        gap: isMobile ? 28 : 24,
        width: "100%",
      }}
    >
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", flexDirection: "column", gap: 8 }}
        >
          <span
            style={{
              fontSize: isMobile ? 40 : 52,
              fontWeight: 600,
              color: colors.maroon,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            {s.value}
          </span>
          <span
            style={{
              fontSize: 13,
              color: colors.gray,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {s.label}
          </span>
        </motion.div>
      ))}
    </motion.section>
  );
}
