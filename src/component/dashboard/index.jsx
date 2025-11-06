import React from "react";

export default function Dashboard({ 
    // avgPercent, 
    statusCounts, 
    sortBy, 
    setFilters, 
    applyFilters 
}) {
    return (
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
                <label className="text-sm">Sort</label>
                <select
                    value={sortBy}
                    onChange={
                        (e) => {
                            setFilters((f) => ({ ...f, sortBy: e.target.value }))
                            setTimeout(applyFilters, 0);
                        }
                    }
                    className="p-2 border rounded"
                >
                    <option value="dueDate">Due date</option>
                    <option value="percentComplete">% complete</option>
                    <option value="fitScore">Fit Score</option>
                </select>
            </div>

            <div className="p-2 bg-white rounded shadow-sm">
                <div className="text-sm">Status</div>
                <div className="flex gap-2 mt-1">
                    {Object.keys(statusCounts).map((k) => (
                        <div key={k} className="text-sm">
                            {k}: {statusCounts[k]}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}