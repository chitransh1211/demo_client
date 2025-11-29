export const downloadCsv = (data, filename = "data.csv") => {
  if (!Array.isArray(data) || data.length === 0) {
    console.error("Invalid or empty data for CSV export.");
    return;
  }

  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(","), 
    ...data.map(row =>
      headers.map(field => {
        const value = row[field] ?? "";
       
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(",")
    )
  ];

  const csvContent = csvRows.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
};

  