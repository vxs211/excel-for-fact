import './App.css';
import { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';

function App() {
  return <PublicExcelDashboard />;
}

function PublicExcelDashboard() {
  const [sheets, setSheets] = useState([]);
  const [selectedSheet, setSelectedSheet] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Use the correct URL for local dev and GitHub Pages
  const isProd = window.location.hostname.includes('github.io');
  const excelUrl = isProd
    ? "https://<your-github-username>.github.io/<repo-name>/data.xlsx"
    : "/AUTO PARTS STOCK JULY.xlsx";

  // Fetch and parse Excel file
  const fetchExcel = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(excelUrl);
      if (!res.ok) throw new Error("Failed to fetch file");
      const blob = await res.blob();
      const data = await blob.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const sheetNames = workbook.SheetNames;
      setSheets(sheetNames);
      // Default to first sheet if none selected
      if (!selectedSheet && sheetNames.length > 0) {
        setSelectedSheet(sheetNames[0]);
      }
      // If selected sheet is gone, reset
      if (selectedSheet && !sheetNames.includes(selectedSheet)) {
        setSelectedSheet(sheetNames[0]);
      }
      // Parse table data for selected sheet
      if (selectedSheet && sheetNames.includes(selectedSheet)) {
        const ws = workbook.Sheets[selectedSheet];
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
        setTableData(rows);
      }
      setLastUpdated(new Date());
    } catch (err) {
      setError("Failed to load Excel file.");
      setSheets([]);
      setTableData([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial load and polling
  useEffect(() => {
    fetchExcel();
    const interval = setInterval(fetchExcel, 5000); // 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Reload table data if selectedSheet changes
  useEffect(() => {
    if (!sheets.length || !selectedSheet) return;
    fetchExcel();
  }, [selectedSheet]);

  return (
    <div className="flex h-screen">
      {/* Sidebar toggle button for mobile */}
      <button
        className="md:hidden fixed top-2 left-2 z-20 bg-gray-900 text-white px-3 py-2 rounded shadow"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      {/* Sidebar for sheet navigation */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-gray-900 text-white p-4 z-10 transition-transform duration-200 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:block`}
        style={{ minWidth: 0 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Sheets</h2>
          <button className="md:hidden text-white text-2xl" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar">×</button>
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : (
          <ul>
            {sheets.map(sheet => (
              <li
                key={sheet}
                className={`mb-2 cursor-pointer hover:underline ${selectedSheet === sheet ? 'font-bold text-blue-300' : ''}`}
                onClick={() => {
                  setSelectedSheet(sheet);
                  setSidebarOpen(false);
                }}
              >
                {sheet}
              </li>
            ))}
          </ul>
        )}
      </aside>
      {/* Main content area */}
      <main className="flex-1 bg-gray-100 p-2 md:p-4 overflow-auto min-w-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
          <h1 className="text-2xl font-bold text-gray-900">Excel Dashboard Live</h1>
        </div>
        <div className="bg-white rounded shadow p-2 md:p-4 text-gray-900">
          {selectedSheet ? (
            loading ? (
              <p>Loading table...</p>
            ) : error ? (
              <p className="text-red-400">{error}</p>
            ) : tableData.length > 1 ? (
              <div>
                <div className="text-xs text-gray-500 mb-2">Last updated: {lastUpdated && lastUpdated.toLocaleTimeString()}</div>
                <input
                  className="mb-2 px-2 py-1 border rounded w-full max-w-xs text-sm"
                  placeholder="Search..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <div className="overflow-x-auto">
                  <table className="min-w-full border text-xs md:text-sm">
                    <thead className="sticky top-0 bg-gray-200">
                      <tr>
                        {tableData[0] && tableData[0].map((col, idx) => (
                          <th key={idx} className="border px-2 py-1 font-semibold text-left whitespace-nowrap">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableData.slice(1)
                        .filter(row =>
                          search.trim() === "" ||
                          row.some(cell =>
                            String(cell).toLowerCase().includes(search.toLowerCase())
                          )
                        )
                        .map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="border px-2 py-1 whitespace-nowrap">{cell}</td>
                            ))}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <p>No data in this sheet.</p>
            )
          ) : (
            <p>Welcome! Select a sheet to view data.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;