import fs from "node:fs/promises";
import path from "node:path";
import * as XLSX from "xlsx";
import type { BalkanNode } from "@/types/types";

type Row = Record<string, unknown>;

/**
 * Loads BalkanNode[] from the first sheet of the Excel workbook at FAMILY_EXCEL_PATH.
 * Returns null when FAMILY_EXCEL_PATH is not set.
 */
export async function loadFamilyFromExcel(): Promise<BalkanNode[] | null> {
  const excelPath = process.env.FAMILY_EXCEL_PATH;
  if (!excelPath) return null;

  const resolved = path.resolve(process.cwd(), excelPath);
  const buffer = await fs.readFile(resolved);
  const workbook = XLSX.read(buffer, { type: "buffer", cellDates: true });

  const firstSheet = workbook.SheetNames[0];
  return rowsToNodes(sheetRows(workbook, firstSheet));
}

function rowsToNodes(rows: Row[]): BalkanNode[] {
  const nodes: BalkanNode[] = [];

  for (const r of rows) {
    const id = num(r.id);
    if (id == null) continue;

    const name = convertName(r.first_name, r.middle_name, r.last_name);
    if (name == null) continue; // Skip rows with an id but no name

    const pids = idList(r.pids);

    nodes.push({
      id: id,
      fid: num(r.fid),
      mid: num(r.mid),
      pids: pids.length > 0 ? pids : null,
      name: name,
      nickname: str(r.nickname),
      maiden_name: str(r.maiden_name),
      gender: str(r.gender),
      birth_date: str(r.birth_date),
      birth_year: str(r.birth_year),
      birth_location: str(r.birth_location),
      is_living: bool(r.is_living),
      death_date: str(r.death_date),
      death_year: str(r.death_year),
      death_location: str(r.death_location),
      profession: str(r.profession),
      studies: str(r.studies),
      branch: str(r.branch ?? r.rammura),
      bio: str(r.bio ?? r.short_description),
    });
  }

  return nodes;
}


function sheetRows(wb: XLSX.WorkBook, sheetName: string | undefined): Row[] {
  if (!sheetName) return [];
  const raw = XLSX.utils.sheet_to_json<Row>(wb.Sheets[sheetName], { defval: null });

  return raw.map((row) => {
    const out: Row = {};
    for (const [key, value] of Object.entries(row)) {
      out[key.trim().toLowerCase().replace(/\s+/g, "_")] = value;
    }
    return out;
  });
}

function convertName(first: unknown, middle: unknown, last: unknown): string | null {
  const fullName = [str(first), str(middle), str(last)]
    .filter((part): part is string => part !== null)
    .join(" ");

  return fullName || null;
}

function str(v: unknown): string | null {
  if (v == null) return null;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const s = String(v).trim();
  return s === "" ? null : s;
}

function num(v: unknown): number | null {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function bool(v: unknown): boolean | null {
  if (v == null || v === "") return null;
  if (typeof v === "boolean") return v;
  const s = String(v).trim().toLowerCase();
  if (["true", "yes", "y", "1"].includes(s)) return true;
  if (["false", "no", "n", "0"].includes(s)) return false;
  return null;
}

function idList(v: unknown): number[] {
  if (v == null || v === "") return [];
  return String(v)
    .split(/[,;\s]+/)
    .map(Number)
    .filter(Number.isFinite);
}