import React from "react";

export default function Filter({
    filters,
    setFilters,
    naicsOptions,
    setAsideOptions,
    vehicleOptions,
    applyFilters,
}) {
    return (
        <aside className="p-4 rounded shadow-sm bg-white md:col-span-1">
            <h2 className="text-lg font-medium mb-2">Filters</h2>

            <label className="block text-sm">NAICS</label>
            <select
                value={filters.naics}
                onChange={(e) => setFilters((f) => ({ ...f, naics: e.target.value }))}
                className="w-full mb-2 p-2 border rounded"
            >
                <option value="">Any</option>
                {naicsOptions.map((n) => (
                    <option key={n} value={n}>
                        {n}
                    </option>
                ))}
            </select>

            <label className="block text-sm">Set-Aside</label>
            <div className="flex flex-wrap gap-2 mb-2">
                {setAsideOptions.map((s) => {
                    const sel = filters.setAside.includes(s);
                    return (
                        <button
                            key={s}
                            onClick={() =>
                                setFilters((f) => ({
                                    ...f,
                                    setAside: sel
                                        ? f.setAside.filter((x) => x !== s)
                                        : [...f.setAside, s],
                                }))
                            }
                            className={`px-2 py-1 rounded border ${sel ? "bg-gray-800 text-white" : "bg-white"
                                }`}
                        >
                            {s}
                        </button>
                    );
                })}
            </div>

            <label className="block text-sm">Vehicle</label>
            <select
                value={filters.vehicle}
                onChange={(e) => setFilters((f) => ({ ...f, vehicle: e.target.value }))}
                className="w-full mb-2 p-2 border rounded"
            >
                <option value="">Any</option>
                {vehicleOptions.map((v) => (
                    <option key={v} value={v}>
                        {v}
                    </option>
                ))}
            </select>

            <label className="block text-sm">Agency</label>
            <input
                placeholder="Type & Enter"
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        const val = e.target.value.trim();
                        if (!val) return;
                        setFilters((f) => ({
                            ...f,
                            agency: f.agency.includes(val) ? f.agency : [...f.agency, val],
                        }));
                        e.target.value = "";
                    }
                }}
                className="w-full mb-2 p-2 border rounded"
            />

            <div className="flex flex-wrap gap-2 mb-2">
                {filters.agency.map((a) => (
                    <span key={a} className="px-2 py-1 bg-gray-100 rounded text-sm">
                        {a}{" "}
                        <button
                            onClick={() =>
                                setFilters((f) => ({
                                    ...f,
                                    agency: f.agency.filter((x) => x !== a),
                                }))
                            }
                        >
                            ×
                        </button>
                    </span>
                ))}
            </div>

            <label className="block text-sm">Keywords</label>
            <input
                placeholder="Add keyword"
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        const val = e.target.value.trim();
                        if (!val) return;
                        setFilters((f) => ({ ...f, keywords: [...f.keywords, val] }));
                        e.target.value = "";
                    }
                }}
                className="w-full mb-2 p-2 border rounded"
            />

            <div className="flex flex-wrap gap-2 mb-2">
                {filters.keywords.map((k) => (
                    <span key={k} className="px-2 py-1 bg-blue-50 rounded text-sm">
                        {k}{" "}
                        <button
                            onClick={() =>
                                setFilters((f) => ({
                                    ...f,
                                    keywords: f.keywords.filter((x) => x !== k),
                                }))
                            }
                        >
                            ×
                        </button>
                    </span>
                ))}
            </div>

            <div className="flex gap-2">
                <button
                    onClick={applyFilters}
                    className="px-3 py-2 bg-blue-600 text-white rounded"
                >
                    Apply
                </button>
                <button
                    onClick={() => {
                        setFilters({
                            naics: "",
                            vehicle: "",
                            setAside: [],
                            agency: [],
                            keywords: [],
                            sortBy: "dueDate",
                        })
                        applyFilters()
                        }
                    }
                    className="px-3 py-2 border rounded"
                >
                    Reset
                </button>
            </div>
        </aside>
    )
}