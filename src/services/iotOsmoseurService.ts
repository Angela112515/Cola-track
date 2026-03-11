/**
 * IoT Osmoseur data-fetching service.
 *
 * Provides typed wrappers around the /api/iot/osmoseur endpoints.
 * Uses native fetch (consistent with the rest of the codebase).
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface IoTOsmoseurReading {
    id: string;
    device_id: string;
    debit_in: number | null;
    turb_in: number | null;
    ph: number | null;
    tds: number | null;
    debit_out: number | null;
    turb_out: number | null;
    created_at: string;
}

export interface IoTOsmoseurStatus {
    status: "CONNECTED" | "DISCONNECTED";
    last_seen: string | null;
}

// ---------------------------------------------------------------------------
// Service
// ---------------------------------------------------------------------------

const iotOsmoseurService = {
    /** Get the most recent sensor reading. */
    getLatest: async (): Promise<IoTOsmoseurReading | null> => {
        const res = await fetch(`${API_URL}/iot/osmoseur/latest`);
        if (res.status === 404) return null;
        if (!res.ok) throw new Error("Failed to fetch latest IoT reading");
        return res.json();
    },

    /** Get time-series data for the last N minutes (default 5). */
    getTimeseries: async (minutes = 5): Promise<IoTOsmoseurReading[]> => {
        const res = await fetch(
            `${API_URL}/iot/osmoseur/timeseries?minutes=${minutes}`
        );
        if (!res.ok) throw new Error("Failed to fetch IoT time-series");
        return res.json();
    },

    /** Get device connectivity status. */
    getStatus: async (): Promise<IoTOsmoseurStatus> => {
        const res = await fetch(`${API_URL}/iot/osmoseur/status`);
        if (!res.ok) throw new Error("Failed to fetch IoT status");
        return res.json();
    },
};

export default iotOsmoseurService;
