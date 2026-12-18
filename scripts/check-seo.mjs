import fs from "node:fs";
import path from "node:path";

/**
 * Audit SEO & Anti-ésotérisme INFORMATIF (non bloquant).
 * Génère reports/seo-audit.json pour guider automatiquement l'itération suivante.
 */
const FORBIDDEN_TERMS = [
  "vibration", "vibrations", "destinée cosmique", "mission sacrée",
  "énergies subtiles", "éveil spirituel", "âme sacrée", "karmique"
];

const distDir = path.resolve("dist");
const report = {
  generatedAt: new Date().toISOString(),
  pagesChecked: 0,
  warnings: []
};

function scanDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(full);
    } else if (entry.name.endsWith(".html")) {
      report.pagesChecked += 1;
      const html = fs.readFileSync(full, "utf8");
      const rel = path.relative(distDir, full);
      // Ignorer le stub de redirection racine généré par Astro i18n (/ -> /fr/)
      if (rel === "index.html") continue;
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      if (!titleMatch) report.warnings.push({ file: rel, rule: "missing_title" });
      else if (titleMatch[1].length > 65) report.warnings.push({ file: rel, rule: "title_too_long", length: titleMatch[1].length });
      if (!descMatch) report.warnings.push({ file: rel, rule: "missing_meta_description" });
      else if (descMatch[1].length > 160) report.warnings.push({ file: rel, rule: "meta_description_too_long", length: descMatch[1].length });
      if (!html.includes("application/ld+json")) report.warnings.push({ file: rel, rule: "missing_json_ld" });
      const lower = html.toLowerCase();
      for (const term of FORBIDDEN_TERMS) {
        if (lower.includes(term)) {
          report.warnings.push({ file: rel, rule: "esoteric_term_detected", term });
        }
      }
    }
  }
}

scanDir(distDir);
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/seo-audit.json", JSON.stringify(report, null, 2));
console.log(`[check:seo] ${report.pagesChecked} page(s) analysée(s), ${report.warnings.length} point(s) d'amélioration enregistrés dans reports/seo-audit.json.`);
