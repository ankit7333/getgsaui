import React from "react";

export default function Drawer({ details, markAsSubmitted, setDetails }) {
    if (!details) return null;

    return (
        <aside className="fixed right-4 top-20 w-96 p-4 bg-white shadow-lg rounded">
            <h3 className="text-lg font-semibold">{details.title}</h3>
            <div className="text-sm text-gray-600">
                {details.agency} • {details.naics}
            </div>
            <p className="mt-2 text-sm">Summary: {details.title}</p>

            <div className="mt-3">
                <div className="text-sm font-medium">Stage</div>
                <div className="flex gap-2 mt-2">
                    {["Draft", "Ready", "Submitted", "Awarded", "Lost"].map((s) => (
                        <div
                            key={s}
                            className={`px-2 py-1 rounded text-sm ${details.status === s ? "bg-green-200" : ""
                                }`}
                        >
                            {s}
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 flex gap-2">
                <button
                    onClick={() => {
                        markAsSubmitted(details.id);
                        setDetails(null);
                    }}
                    className="px-3 py-2 bg-blue-600 text-white rounded"
                >
                    Mark as Submitted
                </button>
                <button
                    onClick={() => setDetails(null)}
                    className="px-3 py-2 border rounded"
                >
                    Close
                </button>
            </div>
        </aside>
    )
}