import './App.css'
import React, { useEffect, useMemo, useState } from "react";
import { APPLICATIONS } from "./data/application";
import Filter from "./component/filter";
import Result from "./component/result";
import Dashboard from "./component/dashboard";
import Drawer from "./component/drawer";

export default function App() {
  const unique = (arr) => Array.from(new Set(arr));
  const naicsOptions = unique(APPLICATIONS.map((a) => a.naics));
  const setAsideOptions = unique(APPLICATIONS.flatMap((a) => a.setAside));
  const vehicleOptions = unique(APPLICATIONS.map((a) => a.vehicle));
  const agencyOptions = unique(APPLICATIONS.map((a) => a.agency));

  const [filters, setFilters] = useState({
    naics: "",
    vehicle: "",
    setAside: [],
    agency: [],
    keywords: [],
    sortBy: "dueDate",
  });
  const [results, setResults] = useState(APPLICATIONS);
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState(null);
  const [toast, setToast] = useState(null);

  const applyFilters = () => {
    setLoading(true);
    setTimeout(() => {
      let filtered = APPLICATIONS.filter((a) => {
        if (filters.naics && a.naics !== filters.naics) return false;
        if (filters.vehicle && a.vehicle !== filters.vehicle) return false;
        if (
          filters.setAside.length &&
          !filters.setAside.some((s) => a.setAside.includes(s))
        )
          return false;
        if (
          filters.keywords.length &&
          !filters.keywords.some((k) =>
            a.title.toLowerCase().includes(k.toLowerCase())
          )
        )
          return false;
        return true;
      });

      filtered = [...filtered].sort((a, b) => {
        switch (filters.sortBy) {
          case "dueDate":
            return new Date(a.dueDate) - new Date(b.dueDate);
          case "percentComplete":
            return b.percentComplete - a.percentComplete;
          case "fitScore":
            return b.fitScore - a.fitScore;
          default:
            return 0;
        }
      });

      setResults(filtered);
      setLoading(false);
    }, 500)
  }

  const markAsSubmitted = (id) => {
    setResults((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: "Submitted", percentComplete: 100 } : p
      )
    );
    setToast("Marked as Submitted");
    setTimeout(() => setToast(null), 2000);
  };

  const statusCounts = useMemo(() => {
    const counts = { Draft: 0, Ready: 0, Submitted: 0, Awarded: 0, Lost: 0 };
    results.forEach((r) => (counts[r.status] = (counts[r.status] || 0) + 1));
    return counts;
  }, [results]);

  const avgPercent = useMemo(() => {
    if (!results.length) return 0;
    return Math.round(
      results.reduce((s, r) => s + r.percentComplete, 0) / results.length
    );
  }, [results]);

  return (
    <div className="font-sans text-base">
      <header className="flex items-center justify-between mb-4 p-4 bg-blue-200">
        <h1 className="text-2xl font-semibold">Get-GSA UI — Modular</h1>
        <div className="flex items-center gap-2">
          <div className="w-40 bg-gray-100 rounded h-3 overflow-hidden">
            <div
              style={{ width: `${avgPercent}%` }}
              className="h-3 bg-gray-600"
            />
          </div>
          <div>{avgPercent}%</div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4">
        <Filter
          filters={filters}
          setFilters={setFilters}
          naicsOptions={naicsOptions}
          setAsideOptions={setAsideOptions}
          vehicleOptions={vehicleOptions}
          agencyOptions={agencyOptions}
          applyFilters={applyFilters}
          presets={[]}
          setPresets={() => { }}
          setToast={setToast}
        />

        <main className="md:col-span-3">
          <Dashboard
            avgPercent={avgPercent}
            statusCounts={statusCounts}
            sortBy={filters.sortBy}
            setFilters={setFilters}
            applyFilters={applyFilters}
          />
          <section className="bg-white rounded p-4 shadow-sm">
            <Result
              results={results}
              loading={loading}
              setDetails={setDetails}
            />
          </section>
        </main>
      </div>

      <Drawer
        details={details}
        markAsSubmitted={markAsSubmitted}
        setDetails={setDetails}
      />

      {toast && (
        <div className="fixed bottom-4 right-4 bg-black text-white px-4 py-2 rounded">
          {toast}
        </div>
      )}
    </div>
  )
}
