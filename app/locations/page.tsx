'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MapPin, Filter } from 'lucide-react';
import { api } from '@/lib/api';
import type { AVLocation } from '@/lib/types';

// Dynamically import map component (Leaflet needs window object)
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center bg-gray-800">
      <div className="text-gray-400">Loading map...</div>
    </div>
  ),
});

export default function LocationsPage() {
  const [locations, setLocations] = useState<AVLocation[]>([]);
  const [filteredLocations, setFilteredLocations] = useState<AVLocation[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLocations() {
      try {
        const data = await api.getLocations();
        setLocations(data);
        setFilteredLocations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load locations');
      } finally {
        setLoading(false);
      }
    }
    fetchLocations();
  }, []);

  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredLocations(locations);
    } else {
      setFilteredLocations(locations.filter(loc => loc.status === statusFilter));
    }
  }, [statusFilter, locations]);

  const statusCounts = {
    operational: locations.filter(l => l.status === 'operational').length,
    testing: locations.filter(l => l.status === 'testing').length,
    planned: locations.filter(l => l.status === 'planned').length,
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-96">
            <div className="text-gray-400">Loading locations...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 sm:p-6">
            <h2 className="text-xl font-semibold text-red-400 mb-2">
              Failed to load locations
            </h2>
            <p className="text-gray-300">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-blue-400" />
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              AV Deployment Locations
            </h1>
          </div>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
          <p className="text-sm sm:text-base text-gray-400 mt-3">
            Track where autonomous vehicles are operating worldwide
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <p className="text-xs sm:text-sm text-gray-400">Operational</p>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-white">{statusCounts.operational}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <p className="text-xs sm:text-sm text-gray-400">Testing</p>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-white">{statusCounts.testing}</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <p className="text-xs sm:text-sm text-gray-400">Planned</p>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-white">{statusCounts.planned}</p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-gray-400" />
            <label className="text-sm font-medium text-gray-300">Filter by Status</label>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-64 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Locations ({locations.length})</option>
            <option value="operational">Operational ({statusCounts.operational})</option>
            <option value="testing">Testing ({statusCounts.testing})</option>
            <option value="planned">Planned ({statusCounts.planned})</option>
          </select>
        </div>

        {/* Map */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <div className="h-[500px] sm:h-[600px] lg:h-[700px]">
            <MapView locations={filteredLocations} />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-sm font-semibold text-white mb-3">Map Legend</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-300">Operational - Active service</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
              <span className="text-sm text-gray-300">Testing - Pilot programs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-300">Planned - Future deployment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
