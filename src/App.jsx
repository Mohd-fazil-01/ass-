import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterSource, setFilterSource] = useState("");
  const [cat, setCat] = useState([]);

  const [darkMode, setDarkMode] = useState(true);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/iocs.json"); // Make sure iocs.json is in public folder
        setData(res.data);
        setCat(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filters
  useEffect(() => {
    let filtered = data;

    if (filterType) {
      filtered = filtered.filter(
        (item) => item.type.toLowerCase() === filterType.toLowerCase()
      );
    }

    if (filterSource) {
      filtered = filtered.filter(
        (item) => item.source.toLowerCase() === filterSource.toLowerCase()
      );
    }

    if (searchTerm) {
      filtered = filtered.filter((item) =>
        item.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setCat(filtered);
  }, [data, searchTerm, filterType, filterSource]);

  // Count summary
  const alltotal = data.length;
  const totalIPs = data.filter((d) => d.type === "ip").length;
  const totalSubnets = data.filter((d) => d.type === "subnet").length;
  const totalURLs = data.filter((d) => d.type === "url").length;

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg animate-pulse">
          Fetching Threat Intelligence Feeds...
        </p>
      </div>
    );

  return (
    <div className={darkMode ? "min-h-screen bg-gray-900 text-white" : "min-h-screen bg-white text-black"}>
      
      {/* Header */}
      <header className="shadow-md p-6 mb-6 flex flex-col md:flex-row justify-between items-center bg-inherit text-inherit">
        <div className="mb-4 md:mb-0">
          <h1 className="text-3xl font-bold">🔐 Threat Intelligence Dashboard</h1>
          <p className="opacity-70">Monitoring IOCs from multiple sources</p>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-xl bg-gray-300 text-black hover:shadow-md transition"
        >
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4 justify-center items-center px-6">
        <input
          type="text"
          placeholder="Search with Type IOC..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 rounded-xl shadow hover:shadow-lg transition w-full sm:w-1/2 border bg-inherit text-inherit"
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className=" p-2 rounded-xl shadow hover:shadow-lg transition w-full sm:w-1/5 border bg-inherit text-inherit"
        >
          <option value="">All Types</option>
          <option value="ip">IP</option>
          <option value="subnet">Subnet</option>
          <option value="url">URL</option>
        </select>

        <select
          value={filterSource}
          onChange={(e) => setFilterSource(e.target.value)}
          className="p-2 rounded-xl shadow hover:shadow-lg transition w-full sm:w-1/5 border bg-inherit text-inherit"
        >
          <option value="">All Sources</option>
          <option value="blocklist.de">blocklist.de</option>
          <option value="spamhaus">spamhaus</option>
          <option value="digitalside">digitalside</option>
        </select>
      </div>

      {/* Summary Widgets */}
      <main className="px-6">
        <div className="grid grid-cols-1 grid-cols-2 md:grid-cols-4 gap-6 mb-6">

    {/* Total Entry */}
    <div
      className="p-6 rounded-2xl shadow hover:shadow-2xl transition border cursor-pointer bg-inherit text-inherit"
      onClick={() => setCat(data)}
    >
      <h2 className="text-sm font-semibold opacity-70">Total Entry</h2>
      <p className="text-2xl font-bold text-blue-500">{alltotal}</p>
      <div className="w-full bg-gray-300 h-3 rounded-full mt-2">
        <div className="bg-blue-500 h-3 rounded-full w-full"></div>
      </div>
    </div>

    {/* Total IPs */}
    <div
      className="p-6 rounded-2xl shadow hover:shadow-2xl transition border  cursor-pointer bg-inherit text-inherit"
      onClick={() => setCat(data.filter((items) => items.type === "ip"))}
    >
      <h2 className="text-sm font-semibold opacity-70">Total IPs</h2>
      <p className="text-2xl font-bold text-teal-700">{totalIPs}</p>
      <div className="w-full bg-gray-300 h-3 rounded-full mt-2">
        <div
          className="bg-teal-700 h-3 rounded-full"
          style={{ width: `${alltotal === 0 ? 0 : (totalIPs / alltotal) * 100}%` }}
        ></div>
      </div>
      <p className="text-xs mt-1 opacity-70">{alltotal === 0 ? 0 : ((totalIPs / alltotal) * 100).toFixed(1)}%</p>
    </div>

    {/* Total Subnets */}
    <div
      className="p-6 rounded-2xl shadow hover:shadow-2xl transition border cursor-pointer bg-inherit text-inherit"
      onClick={() => setCat(data.filter((items) => items.type === "subnet"))}
    >
      <h2 className="text-sm font-semibold opacity-70">Total Subnets</h2>
      <p className="text-2xl font-bold text-green-500">{totalSubnets}</p>
      <div className="w-full bg-gray-300 h-3 rounded-full mt-2">
        <div
          className="bg-green-500 h-3 rounded-full"
          style={{ width: `${alltotal === 0 ? 0 : (totalSubnets / alltotal) * 100}%` }}
        ></div>
      </div>
      <p className="text-xs mt-1 opacity-70">{alltotal === 0 ? 0 : ((totalSubnets / alltotal) * 100).toFixed(1)}%</p>
    </div>

    {/* Total URLs */}
    <div
      className="p-6 rounded-2xl shadow hover:shadow-2xl transition border cursor-pointer bg-inherit text-inherit"
      onClick={() => setCat(data.filter((items) => items.type === "url"))}
    >
      <h2 className="text-sm font-semibold opacity-70">Total URLs</h2>
      <p className="text-2xl font-bold text-red-500">{totalURLs}</p>
      <div className="w-full bg-gray-300 h-3 rounded-full mt-2">
        <div
          className="bg-red-500 h-3 rounded-full"
          style={{ width: `${alltotal === 0 ? 0 : (totalURLs / alltotal) * 100}%` }}
        ></div>
      </div>
      <p className="text-xs mt-1 opacity-70">{alltotal === 0 ? 0 : ((totalURLs / alltotal) * 100).toFixed(1)}%</p>
    </div>

  </div>

        {/* IOC Table */}
        <div className="rounded-2xl shadow overflow-x-auto bg-inherit text-inherit">
          <h2 className="px-4 py-2 font-bold opacity-80">IOC Data</h2>
          <table className="w-full min-w-max text-left border-collapse text-[10px] md:text-sm">
            <thead className="opacity-70">
              <tr>
                <th className="px-2 md:px-6 py-2 md:py-3 font-semibold">Value</th>
                <th className="px-2 md:px-6 py-2 md:py-3 font-semibold">Type</th>
                <th className="px-2 md:px-6 py-2 md:py-3 font-semibold">Source</th>
                <th className="px-2 md:px-6 py-2 md:py-3 font-semibold">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {cat.map((ioc, index) => (
                <tr key={index} className="border-t hover:opacity-70 transition">
                  <td className="px-2 md:px-6 py-2 md:py-3">{ioc.value}</td>
                  <td className="px-2 md:px-6 py-2 md:py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-[8px] md:text-xs font-semibold ${
                        ioc.type === "ip"
                          ? "bg-blue-200 text-blue-800"
                          : ioc.type === "subnet"
                          ? "bg-green-200 text-green-800"
                          : "bg-red-200 text-red-800"
                      }`}
                    >
                      {ioc.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-2 md:px-6 py-2 md:py-3">{ioc.source}</td>
                  <td className="px-2 md:px-6 py-2 md:py-3 opacity-70">{new Date(ioc.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
