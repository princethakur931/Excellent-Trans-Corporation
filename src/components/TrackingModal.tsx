"use client";

import { useState } from "react";
import { X, Search, Truck, MapPin, CheckCircle2, Clock } from "lucide-react";

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const demoShipments: Record<
  string,
  {
    id: string;
    origin: string;
    destination: string;
    status: string;
    note: string;
    steps: { title: string; location: string; done: boolean }[];
  }
> = {
  "ETC-DEMO-101": {
    id: "ETC-DEMO-101",
    origin: "Origin Hub (Sample)",
    destination: "Destination Hub (Sample)",
    status: "In Transit (Prototype Demo)",
    note: "Sample prototype status. Connect a live TMS/GPS backend to track active shipments.",
    steps: [
      { title: "Order Confirmed & Dispatched", location: "Origin Facility", done: true },
      { title: "Loaded & Sealed", location: "Dispatch Bay", done: true },
      { title: "Linehaul In Transit", location: "Highway Corridor", done: true },
      { title: "Final Delivery", location: "Destination Facility", done: false },
    ],
  },
};

export default function TrackingModal({ isOpen, onClose }: TrackingModalProps) {
  const [trackingId, setTrackingId] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<(typeof demoShipments)[string] | null>(null);
  const [notFoundId, setNotFoundId] = useState("");

  if (!isOpen) return null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackingId.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter a shipment or LR reference number.");
      setResult(null);
      setNotFoundId("");
      return;
    }
    setError("");
    if (demoShipments[cleaned]) {
      setResult(demoShipments[cleaned]);
      setNotFoundId("");
    } else {
      setResult(null);
      setNotFoundId(cleaned);
    }
  };

  return (
    <div
      id="tracking"
      className="fixed inset-0 z-[70] bg-[#171C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-modal-title"
    >
      <div className="bg-[#F8F5E6] rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative border border-amber-900/10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tracking modal"
          className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer border border-amber-900/10"
        >
          <X className="w-5 h-5 text-[#171C2C]" />
        </button>

        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#1937A5] mb-1">
          SHIPMENT TRACKING
        </p>
        <h3
          id="tracking-modal-title"
          className="text-2xl font-bold text-[#171C2C] mb-2"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Track Your Consignment
        </h3>
        <p className="text-sm text-[#697586] mb-5">
          Enter your consignment or LR reference number to inspect tracking status.
        </p>

        <form onSubmit={handleLookup} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={trackingId}
              onChange={(e) => {
                setTrackingId(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g. ETC-DEMO-101"
              className="flex-1 h-12 rounded-xl border border-slate-200 px-4 text-sm text-[#171C2C] placeholder:text-[#697586]/60 focus:outline-none focus:border-[#1937A5]"
            />
            <button
              type="submit"
              className="h-12 px-5 rounded-xl bg-[#1937A5] hover:bg-[#3159E8] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <Search className="w-4 h-4" />
              Track
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#697586]">
            <span>Try sample ID:</span>
            <button
              type="button"
              onClick={() => {
                setTrackingId("ETC-DEMO-101");
                setError("");
                setNotFoundId("");
                setResult(demoShipments["ETC-DEMO-101"]);
              }}
              className="font-semibold text-[#1937A5] hover:underline cursor-pointer"
            >
              ETC-DEMO-101
            </button>
          </div>
          {error && (
            <p className="text-xs text-red-600" role="alert">
              {error}
            </p>
          )}
        </form>

        {result && (
          <div className="mt-6 rounded-2xl bg-[#F5F7F9] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#1937A5]" />
                <span className="font-bold text-sm text-[#171C2C]">{result.id}</span>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#B6D94C]/30 text-[#171C2C]">
                {result.status}
              </span>
            </div>
            <div className="space-y-2.5">
              {result.steps.map((s) => (
                <div key={s.title} className="flex items-start gap-2.5 text-sm">
                  {s.done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#1937A5] shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="w-4 h-4 text-[#697586] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-semibold text-[#171C2C] leading-tight">{s.title}</p>
                    <p className="text-xs text-[#697586] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {s.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#697586] italic">{result.note}</p>
          </div>
        )}

        {notFoundId && (
          <div className="mt-5 rounded-2xl bg-[#EAF1FC] p-4 text-sm text-[#0D2858]">
            No live tracking backend is connected in this prototype for reference{" "}
            <strong>{notFoundId}</strong>. Please contact our dispatch desk or try sample ID{" "}
            <strong>ETC-DEMO-101</strong>.
          </div>
        )}
      </div>
    </div>
  );
}
