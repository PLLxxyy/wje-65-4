import React from 'react'
import regions from '@/data/regions'
import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

const climateLabels: Record<string, string> = {
  north: '北方',
  south: '南方',
  east: '东方',
  west: '西方',
  central: '中原',
}

interface RegionSelectorProps {
  value: string
  onChange: (region: string) => void
}

export default function RegionSelector({ value, onChange }: RegionSelectorProps) {
  const groupedRegions = regions.reduce((acc, region) => {
    if (!acc[region.climate]) {
      acc[region.climate] = []
    }
    acc[region.climate].push(region)
    return acc
  }, {} as Record<string, typeof regions>)

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value)
  }

  const selectedRegion = regions.find(r => r.id === value)

  return (
    <div className="wood-frame w-full max-w-sm">
      <div className="flex items-center gap-3 mb-3">
        <MapPin className="w-5 h-5 text-amber-200" />
        <label className="chalk-text text-xl tracking-wider">选择地区</label>
      </div>
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-md opacity-90" />
        <div
          className="absolute inset-0 rounded-md opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        <select
          value={value}
          onChange={handleChange}
          className={cn(
            'relative w-full px-4 py-3 rounded-md z-10',
            'bg-transparent text-amber-100 chalk-text text-lg tracking-wide',
            'border-2 border-amber-200/60',
            'cursor-pointer outline-none',
            'transition-all duration-300 ease-out',
            'hover:border-amber-100 hover:shadow-lg hover:shadow-amber-500/20',
            'focus:border-amber-300 focus:shadow-xl focus:shadow-amber-500/30 focus:scale-[1.01]',
            'appearance-none'
          )}
          style={{
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
          }}
        >
          <option value="" disabled className="bg-emerald-900 text-amber-100">
            请选择地区
          </option>
          {Object.entries(groupedRegions).map(([climate, regionList]) => (
            <optgroup key={climate} label={climateLabels[climate]} className="bg-emerald-950 text-amber-100">
              {regionList.map((region) => (
                <option
                  key={region.id}
                  value={region.id}
                  className={cn(
                    'bg-emerald-900 text-amber-100 py-2',
                    'transition-colors duration-200',
                    value === region.id && 'bg-emerald-800 text-amber-200'
                  )}
                >
                  {region.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <svg
            className={cn(
              'w-5 h-5 text-amber-200 transition-transform duration-300',
              'group-focus-within:rotate-180'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {selectedRegion && (
        <div className="mt-3 text-center">
          <p className="chalk-text text-amber-200/80 text-base tracking-wider">
            当前地区：<span className="text-amber-100">{selectedRegion.name}</span>
          </p>
          <p className="text-amber-300/60 text-sm mt-1">
            气候区域：{climateLabels[selectedRegion.climate]}
          </p>
        </div>
      )}
    </div>
  )
}
