import fs from "node:fs";
import path from "node:path";
import * as XLSX from "xlsx";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductRecord {
  id: string;
  name: string;
  slug: string;
  category: string;
  casNumber: string;
  formula: string;
  molecularWeight: string;
  grade: string;
  purity: string;
  appearance: string;
  packaging: string;
  applications: string[];
  industries: string[];
  description: string;
  specs: ProductSpec[];
  isSample?: boolean;
}

const ROOT = process.cwd();
const SOURCE_XLSX = path.join(ROOT, "data", "products-source.xlsx");
const OUTPUT_JSON = path.join(ROOT, "data", "products.json");

function slugify(input: string, index: number): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base ? `${base}-${index}` : `product-${index}`;
}

function classifyProduct(name: string): {
  category: string;
  formula: string;
  mw: string;
  applications: string[];
  industries: string[];
} {
  const n = name.toLowerCase();
  if (n.includes("boron")) {
    return {
      category: "Boronic Acids & Esters",
      formula: "Ar-B(OH)₂",
      mw: "160–280 g/mol",
      applications: ["Suzuki-Miyaura Coupling", "Heterocyclic Cross-Coupling", "API Building Block"],
      industries: ["Pharmaceuticals", "Biotech R&D"],
    };
  }
  if (n.includes("pyridin") || n.includes("picolin")) {
    return {
      category: "Pyridines & Picolines",
      formula: "C₅H₄N-R",
      mw: "94–265 g/mol",
      applications: ["Kinase Inhibitor Scaffolds", "Agrochemical Intermediates", "Ligand Synthesis"],
      industries: ["Pharmaceuticals", "Agrochemicals"],
    };
  }
  if (n.includes("pyrimidin") || n.includes("pyraz") || n.includes("triazin") || n.includes("imidazol")) {
    return {
      category: "Pyrimidines & Azoles",
      formula: "C₄H₄N₂-R",
      mw: "95–245 g/mol",
      applications: ["Antiviral Intermediates", "N-Heterocyclic Synthesis", "Nucleoside Analogues"],
      industries: ["Pharmaceuticals", "Life Sciences"],
    };
  }
  if (n.includes("indol") || n.includes("quinolin") || n.includes("isoquinolin") || n.includes("benz")) {
    return {
      category: "Benzenes & Bicyclics",
      formula: "C₈H₇N / Ar-R",
      mw: "130–290 g/mol",
      applications: ["CNS & Oncology Intermediates", "Multi-Step Synthesis", "Fine Chemical R&D"],
      industries: ["Pharmaceuticals", "Specialty Chemicals"],
    };
  }
  if (n.includes("bromo") || n.includes("chloro") || n.includes("fluoro") || n.includes("iodo")) {
    return {
      category: "Halogenated Intermediates",
      formula: "Ar-X (X = F, Cl, Br, I)",
      mw: "140–320 g/mol",
      applications: ["Buchwald-Hartwig Amination", "Grignard Precursors", "Balz-Schiemann Fluorination"],
      industries: ["Pharmaceuticals", "Fine Chemicals"],
    };
  }
  return {
    category: "Specialty Intermediates",
    formula: "Custom Molecular Spec",
    mw: "On COA",
    applications: ["Custom Synthesis", "Process R&D", "Commercial Intermediate Supply"],
    industries: ["Pharmaceuticals", "Fine Chemicals"],
  };
}

function run() {
  if (!fs.existsSync(SOURCE_XLSX)) {
    console.warn("[import-products] data/products-source.xlsx not found. Generating 20 sample placeholders.");
    const samples: ProductRecord[] = Array.from({ length: 20 }, (_, idx) => {
      const i = idx + 1;
      const name = `Sample Fine Chemical Intermediate #${i}`;
      return {
        id: `VC-SAMPLE-${String(i).padStart(3, "0")}`,
        name,
        slug: slugify(name, i),
        category: "Specialty Intermediates",
        casNumber: `1000-${String(10 + i).padStart(2, "0")}-${i % 9}`,
        formula: "C₈H₉NO",
        molecularWeight: "135.16 g/mol",
        grade: "Pharma / R&D Grade",
        purity: "≥ 98.0% (HPLC)",
        appearance: "Off-white crystalline powder",
        packaging: "100 g / 1 kg / 25 kg HDPE drum",
        applications: ["Custom Synthesis", "API Intermediate"],
        industries: ["Pharmaceuticals", "Fine Chemicals"],
        description: `Sample placeholder entry for ${name}. Replace data/products-source.xlsx to import real catalog.`,
        specs: [
          { label: "Assay (HPLC)", value: "≥ 98.0%" },
          { label: "Moisture (KF)", value: "≤ 0.5%" },
          { label: "Scale", value: "Grams to Tons" },
        ],
        isSample: true,
      };
    });
    fs.writeFileSync(OUTPUT_JSON, JSON.stringify(samples, null, 2), "utf8");
    console.log(`[import-products] Wrote ${samples.length} sample products to data/products.json`);
    return;
  }

  const wb = XLSX.readFile(SOURCE_XLSX);
  const firstSheet = wb.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[firstSheet], { defval: "" });

  const products: ProductRecord[] = [];
  rows.forEach((row, idx) => {
    const keys = Object.keys(row);
    const nameKey = keys.find((k) => k.toLowerCase().includes("product") || k.toLowerCase().includes("name")) ?? keys[0];
    const casKey = keys.find((k) => k.toLowerCase().includes("cas")) ?? keys[1];

    const name = String(row[nameKey] ?? "").trim();
    const cas = String(row[casKey] ?? "").trim() || "Upon Request";
    if (!name) return;

    const meta = classifyProduct(name);
    const index = products.length + 1;
    products.push({
      id: `VC-${String(index).padStart(4, "0")}`,
      name,
      slug: slugify(name, index),
      category: meta.category,
      casNumber: cas,
      formula: meta.formula,
      molecularWeight: meta.mw,
      grade: "Pharma & Fine Chemical Grade",
      purity: "≥ 98.0% (HPLC / GC)",
      appearance: "Crystalline solid / Clear liquid (per batch COA)",
      packaging: "10 g – 500 g Amber Glass · 1 kg – 25 kg HDPE Drum",
      applications: meta.applications,
      industries: meta.industries,
      description: `${name} (CAS ${cas}) manufactured by Varna Chems in Hyderabad with reproducible gram-to-ton scalability, full analytical COA (HPLC, NMR, GC-MS), and strict quality assurance.`,
      specs: [
        { label: "CAS Registry No.", value: cas },
        { label: "Chemical Family", value: meta.category },
        { label: "Standard Purity", value: "≥ 98.0% (HPLC / GC)" },
        { label: "Supply Scale", value: "Grams → Kilograms → Multi-Ton" },
        { label: "Documentation", value: "COA, MSDS, NMR / HPLC Trace" },
      ],
    });
  });

  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(products, null, 2), "utf8");
  console.log(`[import-products] Imported ${products.length} real products from data/products-source.xlsx -> data/products.json`);
}

run();
