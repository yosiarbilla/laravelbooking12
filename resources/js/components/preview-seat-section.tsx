import React, { useState } from "react";
import { ChevronDown, Calendar, Clock } from "lucide-react";

interface PreviewSeatSectionProps {
  onSeatSelect?: (seatId: string) => void;
  selectedSeats?: string[];
}

export default function PreviewSeatSection({
  onSeatSelect,
  selectedSeats = [],
}: PreviewSeatSectionProps) {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedShift, setSelectedShift] = useState("A");

  // Sample seat data - all available for preview
  const seats = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    seat_number: String(i + 1).padStart(2, "0"),
    reserved: false,
  }));

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getShiftTime = (shift: string) => {
    switch (shift) {
      case "A":
        return "10:00 - 14:00";
      case "B":
        return "14:00 - 18:00";
      case "C":
        return "18:00 - 22:00";
      default:
        return "10:00 - 14:00";
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
      {/* Main Card Container */}
      <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
        {/* Card Header */}
        <div className="px-6 py-4 border-b border-[var(--divider)]">
          <h2 className="text-2xl font-semibold text-[var(--ink-base)]">
            Preview Seat
          </h2>
        </div>

        {/* Card Content */}
        <div className="p-6">
          {/* Form Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[800px]">
            {/* Date Picker */}
            <div className="relative">
              <label className="block text-sm font-medium text-[var(--ink-base)] mb-3">
                <Calendar className="w-4 h-4 inline mr-2" />
                Pilih Tanggal
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-[12px] text-[var(--ink-base)] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all duration-200 cursor-pointer shadow-sm hover:border-[var(--brand-yellow)]/50"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--ink-subtle)] pointer-events-none" />
              </div>
            </div>

            {/* Shift Selector */}
            <div className="relative">
              <label className="block text-sm font-medium text-[var(--ink-base)] mb-3">
                <Clock className="w-4 h-4 inline mr-2" />
                Pilih Shift
              </label>
              <div className="relative">
                <select
                  value={selectedShift}
                  onChange={(e) => setSelectedShift(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-[12px] text-[var(--ink-base)] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all duration-200 cursor-pointer appearance-none shadow-sm hover:border-[var(--brand-yellow)]/50"
                >
                  <option value="A">Shift A (10:00 - 14:00)</option>
                  <option value="B">Shift B (14:00 - 18:00)</option>
                  <option value="C">Shift C (18:00 - 22:00)</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--ink-subtle)] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Selection Indicators */}
          <div className="mt-4 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-[var(--brand-yellow)] rounded-[8px] shadow-sm">
              <Calendar className="w-4 h-4 text-black" />
              <span className="text-black font-medium text-sm">
                {formatDate(selectedDate)}
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[var(--brand-yellow)] rounded-[8px] shadow-sm">
              <Clock className="w-4 h-4 text-black" />
              <span className="text-black font-medium text-sm">
                Shift {selectedShift} ({getShiftTime(selectedShift)})
              </span>
            </div>
          </div>

          {/* Seat Map */}
          <div className="mt-6 w-full bg-white p-6">
            <div className="w-full flex justify-center">
              {/* Room Layout Container */}
              <div
                className="bg-gray-100 border-4 border-black rounded-lg p-6 relative"
                style={{ height: "350px", width: "600px" }}
              >
                {/* Gray Rails */}
                <div className="absolute left-2 top-4 bottom-4 w-2 bg-gray-300 rounded" />
                <div className="absolute right-2 top-4 bottom-4 w-2 bg-gray-300 rounded" />
                <div className="absolute left-8 right-8 top-2 h-2 bg-gray-300 rounded" />
                <div className="absolute left-8 right-8 bottom-2 h-2 bg-gray-300 rounded" />

                {/* FRONT DESK */}
                <div className="absolute top-8 right-14 bg-gray-300 rounded px-3 py-1 text-xs font-bold text-gray-700">
                  FRONT DESK
                </div>

                {/* Top Row (4 seats) */}
                <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-10">
                  {seats.slice(0, 4).map((seat) => (
                    <div key={seat.id} className="text-center">
                      <div className="p-1" title={`Seat ${seat.seat_number}`}>
                        <div className="w-4 h-4 rounded-sm border-2 bg-green-500 border-green-600" />
                      </div>
                      <span className="text-[10px] font-bold mt-1 block text-green-500">
                        {seat.seat_number}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Middle Top Row (8 seats) */}
                <div className="absolute top-24 left-1/2 -translate-x-1/2 flex gap-1">
                  {seats.slice(4, 12).map((seat) => (
                    <div key={seat.id} className="text-center">
                      <div className="p-1" title={`Seat ${seat.seat_number}`}>
                        <div className="w-4 h-4 rounded-sm border-2 bg-green-500 border-green-600" />
                      </div>
                      <span className="text-[10px] font-bold mt-1 block text-green-500">
                        {seat.seat_number}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Left Side (2 seats) */}
                <div className="absolute left-1 sm:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                  {seats.slice(12, 14).map((seat) => (
                    <div key={seat.id} className="text-center">
                      <div className="p-1" title={`Seat ${seat.seat_number}`}>
                        <div className="w-4 h-4 rounded-sm border-2 bg-green-500 border-green-600" />
                      </div>
                      <span className="text-[10px] font-bold mt-1 block text-green-500">
                        {seat.seat_number}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Right Side (2 seats) */}
                <div className="absolute right-1 sm:right-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                  {seats.slice(14, 16).map((seat) => (
                    <div key={seat.id} className="text-center">
                      <div className="p-1" title={`Seat ${seat.seat_number}`}>
                        <div className="w-4 h-4 rounded-sm border-2 bg-green-500 border-green-600" />
                      </div>
                      <span className="text-[10px] font-bold mt-1 block text-green-500">
                        {seat.seat_number}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Central Table */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-42 h-12 shadow-inner" />

                {/* Bottom Row (8 seats) */}
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-1">
                  {seats.slice(16, 24).map((seat) => (
                    <div key={seat.id} className="text-center">
                      <div className="p-1" title={`Seat ${seat.seat_number}`}>
                        <div className="w-4 h-4 rounded-sm border-2 bg-green-500 border-green-600" />
                      </div>
                      <span className="text-[10px] font-bold mt-1 block text-green-500">
                        {seat.seat_number}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Single Chair */}
                <div className="absolute bottom-16 left-[6.5rem]">
                  <div className="text-center">
                    <div className="p-1" title={`Seat ${seats[24].seat_number}`}>
                      <div className={getSeatClasses(seats[24].reserved)} />
                    </div>
                    <span className="text-[10px] font-bold mt-1 block text-green-500">
                      {seats[24].seat_number}
                    </span>
                  </div>
                </div>
              </div>
              {/* end room */}
            </div>
            {/* end center */}
          </div>
          {/* end seat map */}
        </div>
        {/* end card content */}
      </div>
      {/* end card */}
    </div>
  );
}
