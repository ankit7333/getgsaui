import React from "react";

const formatDate = (iso) => new Date(iso).toLocaleDateString();

export default function Result({ results, loading, setDetails }) {
    if (loading)
        return (
            <div>
                <div className="h-6 bg-gray-200 rounded mb-2 w-3/4 animate-pulse" />
                <div className="h-6 bg-gray-200 rounded mb-2 w-1/2 animate-pulse" />
                <div className="h-6 bg-gray-200 rounded mb-2 w-2/3 animate-pulse" />
            </div>
        );

    if (!results.length)
        return (
            <div className="p-8 text-center text-gray-600">
                No matches found. Adjust filters.
            </div>
        );

    return (
        <div className="grid gap-2">
            {results.map((r) => (
                <article
                    key={r.id}
                    onClick={() => setDetails(r)}
                    className="p-3 border rounded hover:shadow cursor-pointer"
                >
                    <div className="flex justify-between">
                        <div>
                            <div className="text-lg font-semibold">{r.title}</div>
                            <div className="text-sm text-gray-600">
                                {r.agency} • {r.naics} • {r.vehicle}
                            </div>
                            <div className="mt-1 flex gap-1">
                                {r.setAside.map((s) => (
                                    <span
                                        key={s}
                                        className="text-xs px-2 py-0.5 bg-yellow-50 rounded"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="text-sm text-right">
                            <div>{formatDate(r.dueDate)}</div>
                            <div className="mt-1">Status: {r.status}</div>
                            <div className="mt-1">Fit: {r.fitScore}</div>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    )
}