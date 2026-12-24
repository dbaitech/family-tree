import { readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "@/lib/db";
import { loadFamilyFromExcel } from "@/lib/excelLoader";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    console.log("API /tree called");

    const result = await pool.query("SELECT * FROM balkan_nodes");

    return NextResponse.json(result.rows);
  } catch (err) {
    console.error("DB ERROR:", err);
  }

  // Fallback 1: the Excel workbook at FAMILY_EXCEL_PATH
  try {
    const excelData = await loadFamilyFromExcel();

    if (excelData) {
      return NextResponse.json(excelData, {
        headers: { "X-Data-Source": "excel-fallback" },
      });
    }
  } catch (excelErr) {
    console.error("Failed to load Excel data:", excelErr);
  }

  // Fallback 2: the JSON file at FAMILY_JSON_PATH
  const jsonPath = process.env.FAMILY_JSON_PATH;

  if (jsonPath) {
    try {
      // Relative paths resolve from the project root; absolute paths work as-is
      const raw = await readFile(path.resolve(process.cwd(), jsonPath), "utf-8");

      return NextResponse.json(JSON.parse(raw), {
        headers: { "X-Data-Source": "json-fallback" },
      });
    } catch (jsonErr) {
      console.error("Failed to load JSON data:", jsonErr);
    }
  }

  // Fallback 3: the bundled demo JSON
  try {
    // Lazy-load the JSON bundle only when everything else failed
    const demoModule = await import("../../../data/family.json");
    const demoData = demoModule.default;

    return NextResponse.json(demoData, {
      headers: { "X-Data-Source": "demo-fallback" },
    });
  } catch (importErr) {
    console.error("Failed to load demo data:", importErr);

    return NextResponse.json(
      { error: "Database query failed" },
      { status: 500 }
    );
  }
}