import { MapPin } from 'lucide-react';
import { PHARMACY_PROFILE } from '../data/pharmacyData';

interface StaticLocationMapProps {
  compact?: boolean;
}

export function StaticLocationMap({ compact = false }: StaticLocationMapProps) {
  return (
    <div className="overflow-hidden rounded-md border border-[#DDE7E3] bg-[#F1F6F4]">
      <div className={`relative w-full ${compact ? 'h-56' : 'h-72 sm:h-80'}`}>
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full"
          role="img"
          aria-label="Static illustrative neighbourhood map showing placeholder pharmacy location"
        >
          {/* Base canvas */}
          <rect width="640" height="360" fill="#EFF5F2" />

          {/* Urban blocks */}
          <rect x="28" y="24" width="142" height="96" rx="4" fill="#E3ECE8" />
          <rect x="200" y="24" width="180" height="96" rx="4" fill="#E3ECE8" />
          <rect x="410" y="24" width="202" height="96" rx="4" fill="#DCEAE4" />

          <rect x="28" y="152" width="142" height="86" rx="4" fill="#E3ECE8" />
          <rect x="200" y="152" width="180" height="86" rx="4" fill="#E7EFEA" />
          <rect x="410" y="152" width="202" height="86" rx="4" fill="#E3ECE8" />

          <rect x="28" y="268" width="142" height="68" rx="4" fill="#DCEAE4" />
          <rect x="200" y="268" width="180" height="68" rx="4" fill="#E3ECE8" />
          <rect x="410" y="268" width="202" height="68" rx="4" fill="#E3ECE8" />

          {/* Park patch */}
          <rect x="424" y="38" width="174" height="68" rx="6" fill="#D1E4DC" />
          <text
            x="511"
            y="77"
            textAnchor="middle"
            fill="#3B6253"
            fontSize="12"
            fontFamily="Public Sans, sans-serif"
            fontWeight="500"
          >
            Civil Area Park (Sample)
          </text>

          {/* Horizontal Roads */}
          <rect x="0" y="124" width="640" height="24" fill="#FFFFFF" />
          <line x1="0" y1="136" x2="640" y2="136" stroke="#C5D4CE" strokeWidth="1.5" strokeDasharray="8 8" />

          <rect x="0" y="242" width="640" height="20" fill="#FFFFFF" />

          {/* Vertical Roads */}
          <rect x="174" y="0" width="22" height="360" fill="#FFFFFF" />
          <rect x="384" y="0" width="22" height="360" fill="#FFFFFF" />
          <line x1="395" y1="0" x2="395" y2="360" stroke="#C5D4CE" strokeWidth="1.5" strokeDasharray="8 8" />

          {/* Road Labels */}
          <text
            x="98"
            y="140"
            textAnchor="middle"
            fill="#516660"
            fontSize="10"
            fontFamily="Public Sans, sans-serif"
            fontWeight="500"
          >
            Station Road (Placeholder)
          </text>
          <text
            x="515"
            y="256"
            textAnchor="middle"
            fill="#516660"
            fontSize="10"
            fontFamily="Public Sans, sans-serif"
            fontWeight="500"
          >
            Hospital Link Lane (Sample)
          </text>

          {/* Landmarks */}
          <rect x="218" y="282" width="144" height="40" rx="3" fill="#FFFFFF" stroke="#C5D4CE" />
          <text
            x="290"
            y="306"
            textAnchor="middle"
            fill="#516660"
            fontSize="11"
            fontFamily="Public Sans, sans-serif"
          >
            Railway Junction (Sample)
          </text>

          <rect x="44" y="168" width="110" height="52" rx="3" fill="#FFFFFF" stroke="#C5D4CE" />
          <text
            x="99"
            y="198"
            textAnchor="middle"
            fill="#516660"
            fontSize="11"
            fontFamily="Public Sans, sans-serif"
          >
            City Clinic (Demo)
          </text>

          {/* Highlighted Pharmacy Pin */}
          <circle cx="290" cy="186" r="30" fill="#0F5C43" fillOpacity="0.12" />
          <circle cx="290" cy="186" r="10" fill="#0F5C43" stroke="#FFFFFF" strokeWidth="3" />

          {/* Callout card */}
          <g transform="translate(210, 148)">
            <rect
              x="0"
              y="0"
              width="160"
              height="26"
              rx="4"
              fill="#0F5C43"
            />
            <text
              x="80"
              y="17"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="600"
            >
              Aarogya Pharmacy (Demo)
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE7E3] bg-white px-4 py-3 text-xs text-[#516660]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#0F1D19]">
          <MapPin className="h-3.5 w-3.5 text-[#0F5C43]" aria-hidden="true" />
          <span>{PHARMACY_PROFILE.address.cityState}</span>
        </span>
        <span>Static map illustration · Replace with verified storefront map on launch</span>
      </div>
    </div>
  );
}
