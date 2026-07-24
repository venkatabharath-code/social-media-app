import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export const exportReport = (format, exportData, title, selectedRange) => {
  const fileName = `${title.replace(/\s+/g, "_")}_Report`;

  if (format === "csv") {
    const csvRows = [exportData.cols.join(",")];
    exportData.rows.forEach((row) => {
      csvRows.push(
        exportData.cols
          .map((col) => `"${String(row[col] ?? "").replace(/"/g, '""')}"`)
          .join(","),
      );
    });
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    triggerDownload(blob, `${fileName}.csv`);
    return;
  }

  if (format === "excel") {
    const wsData = [exportData.cols];
    exportData.rows.forEach((row) =>
      wsData.push(exportData.cols.map((col) => row[col] ?? "")),
    );
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, `${fileName}.xlsx`);
    return;
  }

  if (format === "pdf") {
    const doc = new jsPDF();
    doc.text(`${title} Report`, 14, 15);
    doc.setFontSize(10);
    doc.text(
      `Generated: ${new Date().toLocaleDateString()} | Range: ${selectedRange}`,
      14,
      22,
    );
    const bodyData = exportData.rows.map((row) =>
      exportData.cols.map((col) => String(row[col] ?? "")),
    );
    autoTable(doc, { head: [exportData.cols], body: bodyData, startY: 30 });
    doc.save(`${fileName}.pdf`);
  }
};

const triggerDownload = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};
