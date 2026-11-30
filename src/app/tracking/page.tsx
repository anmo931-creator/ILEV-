'use client';

import React, { useState } from 'react';
import {
  Search,
  PackageCheck,
  Truck,
  Warehouse,
  MapPin,
  Calendar,
  ArrowRight,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

const SHEETDB_BASE_URL = 'https://sheetdb.io/api/v1/lr4jeo3bgvc3r';

interface ShipmentRecord {
  tracking_code: string;
  client?: string;
  origin?: string;
  origen?: string;
  destination?: string;
  desti?: string;
  status?: string;
  estat?: string;
  location?: string;
  ubicacio?: string;
  ubicacio_actual?: string;
  eta?: string;
  data_prevista?: string;
}

interface StatusConfig {
  label: string;
  percent: number;
  stepIndex: number;
}

function getStatusConfig(rawStatus?: string): StatusConfig {
  const normalized = (rawStatus || '').trim().toLowerCase();

  if (normalized === 'lliurat' || normalized.includes('lliurat')) {
    return {
      label: rawStatus || 'Lliurat',
      percent: 100,
      stepIndex: 2,
    };
  }

  if (
    normalized === 'en trànsit' ||
    normalized.includes('trànsit') ||
    normalized.includes('transit')
  ) {
    return {
      label: rawStatus || 'En trànsit',
      percent: 50,
      stepIndex: 1,
    };
  }

  if (normalized === 'en magatzem' || normalized.includes('magatzem')) {
    return {
      label: rawStatus || 'En magatzem',
      percent: 10,
      stepIndex: 0,
    };
  }

  return {
    label: rawStatus || 'En magatzem',
    percent: 10,
    stepIndex: 0,
  };
}

export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [shipment, setShipment] = useState<ShipmentRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const performSearch = async (codeToSearch: string) => {
    const trimmed = codeToSearch.trim();
    if (!trimmed) {
      setShipment(null);
      setErrorMessage('Codi no trobat');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch(
        `${SHEETDB_BASE_URL}/search?tracking_code=${encodeURIComponent(trimmed)}`
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: unknown = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setShipment(data[0] as ShipmentRecord);
        setErrorMessage(null);
      } else {
        setShipment(null);
        setErrorMessage('Codi no trobat');
      }
    } catch {
      setShipment(null);
      setErrorMessage('Codi no trobat');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performSearch(trackingCode);
  };

  const originValue = shipment?.origin || shipment?.origen || '—';
  const destinationValue = shipment?.destination || shipment?.desti || '—';
  const etaValue = shipment?.eta || shipment?.data_prevista || '—';
  const locationValue =
    shipment?.location || shipment?.ubicacio_actual || shipment?.ubicacio || '—';
  const statusRaw = shipment?.status || shipment?.estat || '';
  const statusInfo = getStatusConfig(statusRaw);

  const milestones = [
    { label: 'En magatzem', pct: '10%', icon: Warehouse },
    { label: 'En trànsit', pct: '50%', icon: Truck },
    { label: 'Lliurat', pct: '100%', icon: PackageCheck },
  ];

  return (
    <section className="min-h-[75vh] bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Trust & Search Card */}
        <div className="bg-[#FAF8F5] border border-[#1E1917]/15 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-2.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1E1917]">
              <ShieldCheck className="w-4 h-4" />
              <span>Seguiment d&apos;Enviaments en Temps Real</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1E1917] tracking-tight">
              Localitza el teu enviament
            </h1>

            <p className="text-sm sm:text-base text-[#1E1917]/75 max-w-2xl">
              Introdueix el codi de seguiment de la teva comanda per consultar l&apos;estat actual,
              la ruta i la data prevista de lliurament.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#1E1917]/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Ex. TRK-001"
                aria-label="Codi de seguiment"
                className="w-full h-12 pl-11 pr-4 bg-[#1E1917]/[0.03] border border-[#1E1917]/20 focus:border-[#1E1917] focus:bg-[#FAF8F5] focus:outline-none rounded-xl text-sm font-medium text-[#1E1917] transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="h-12 px-8 bg-[#1E1917] hover:bg-[#1E1917]/85 disabled:opacity-60 text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Cercant...</span>
                </>
              ) : (
                <span>Cercar</span>
              )}
            </button>
          </form>

          {/* Two-Color High-Contrast Error Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-[#1E1917] text-[#FAF8F5] text-sm font-semibold flex items-center gap-2.5"
            >
              <AlertCircle className="w-5 h-5 text-[#FAF8F5] shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Clean Two-Color Shipment Result Card + Timeline Progress Bar */}
        {shipment && (
          <div className="bg-[#FAF8F5] border border-[#1E1917]/20 rounded-2xl overflow-hidden shadow-md">
            {/* Result Card Top Header */}
            <div className="bg-[#1E1917] text-[#FAF8F5] px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5]/70 font-semibold">
                  Codi de Seguiment Verificat
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide tabular-nums">
                    {shipment.tracking_code}
                  </h2>
                  {shipment.client && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5]/15 text-[#FAF8F5] text-xs font-medium">
                      {shipment.client}
                    </span>
                  )}
                </div>
              </div>

              <span className="px-3.5 py-1.5 rounded-full border border-[#FAF8F5]/30 bg-[#FAF8F5] text-[#1E1917] text-xs font-semibold tracking-wide">
                {statusInfo.label} · {statusInfo.percent}%
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Visual Progress Bar (Timeline) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#1E1917]/75">
                  <span>Progrés de l&apos;Enviament</span>
                  <span className="tabular-nums text-[#1E1917] font-bold">
                    {statusInfo.percent}%
                  </span>
                </div>

                {/* Track */}
                <div
                  className="w-full h-3.5 bg-[#1E1917]/10 rounded-full overflow-hidden border border-[#1E1917]/15"
                  role="progressbar"
                  aria-valuenow={statusInfo.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out bg-[#1E1917]"
                    style={{ width: `${statusInfo.percent}%` }}
                  />
                </div>

                {/* Timeline Milestones */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {milestones.map((step, idx) => {
                    const Icon = step.icon;
                    const reached = idx <= statusInfo.stepIndex;
                    const isCurrent = idx === statusInfo.stepIndex;
                    return (
                      <div
                        key={step.label}
                        className={`p-3 rounded-xl border text-center sm:text-left transition-colors ${
                          isCurrent
                            ? 'bg-[#1E1917] text-[#FAF8F5] border-[#1E1917]'
                            : reached
                            ? 'bg-[#1E1917]/[0.05] text-[#1E1917] border-[#1E1917]/25'
                            : 'bg-[#FAF8F5] text-[#1E1917]/45 border-[#1E1917]/10'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                          <Icon className="w-4 h-4 mx-auto sm:mx-0 shrink-0" />
                          <span className="text-xs font-semibold">{step.label}</span>
                        </div>
                        <span className="block text-[11px] opacity-75 mt-0.5 tabular-nums">
                          {step.pct}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Key Logistics Data Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-[#1E1917]/15">
                <div className="p-4 rounded-xl bg-[#1E1917]/[0.03] border border-[#1E1917]/15 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1E1917]/65 flex items-center gap-1.5">
                    <ArrowRight className="w-3.5 h-3.5 text-[#1E1917]" />
                    <span>Origen</span>
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#1E1917]">
                    {originValue}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#1E1917]/[0.03] border border-[#1E1917]/15 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1E1917]/65 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1E1917]" />
                    <span>Destí</span>
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#1E1917]">
                    {destinationValue}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#1E1917]/[0.03] border border-[#1E1917]/15 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1E1917]/65 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1E1917]" />
                    <span>Data prevista (ETA)</span>
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#1E1917] tabular-nums">
                    {etaValue}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#1E1917]/[0.03] border border-[#1E1917]/15 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1E1917]/65 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#1E1917]" />
                    <span>Ubicació actual</span>
                  </p>
                  <p className="font-serif text-xl font-semibold text-[#1E1917]">
                    {locationValue}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
