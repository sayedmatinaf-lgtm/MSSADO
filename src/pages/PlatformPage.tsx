/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Satellite,
  Layers,
  MapPin,
  BarChart3,
  ExternalLink,
  CheckCircle2,
  Droplets,
  Flame,
  Wind,
  CloudRain,
  ShieldAlert,
  BookOpen,
  ArrowUpRight,
  Users,
  FileSpreadsheet
} from 'lucide-react';

interface PlatformPageProps {
  onNavigate?: (page: string) => void;
}

const PLATFORM_URL = 'https://chashma-490208.projects.earthengine.app/view/chashma-sar';
const BULLETINS_URL = 'https://chashma-sar.com/bulletins';

export const PlatformPage: React.FC<PlatformPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const hazardCategories = [
    {
      id: 'drought',
      name: 'Drought & Soil Moisture',
      icon: Droplets,
      summary: 'Tracks meteorological, agricultural, and hydrological drought conditions across districts and river basins.'
    },
    {
      id: 'flood',
      name: 'Floods & Rain-on-Snow',
      icon: CloudRain,
      summary: 'Monitors precipitation anomalies, snowmelt dynamics, and flash-flood or riverine flood exposure.'
    },
    {
      id: 'heat',
      name: 'Extreme Heat & Temperature',
      icon: Flame,
      summary: 'Flags heatwave intensity, temperature anomalies, and thermal stress across urban and rural areas.'
    },
    {
      id: 'dust',
      name: 'Dust Storms & Land Stress',
      icon: Wind,
      summary: 'Tracks seasonal dust activity, arid land vulnerability, and surface conditions.'
    },
    {
      id: 'water',
      name: 'Groundwater & Basin Balances',
      icon: Layers,
      summary: 'Synthesizes satellite gravity and hydrological signals to highlight water storage shifts.'
    },
    {
      id: 'agriculture',
      name: 'Crop & Vegetation Stress',
      icon: BarChart3,
      summary: 'Monitors seasonal vegetation health and agricultural stress during key growing and harvest windows.'
    },
    {
      id: 'early-warning',
      name: 'Multi-Hazard Risk & Bulletins',
      icon: ShieldAlert,
      summary: 'Supports bi-weekly Climate & Water Risk Bulletins and early preparedness for humanitarian and technical teams.'
    }
  ];

  const dataSources = [
    'NASA',
    'ECMWF',
    'ESA',
    'CHIRPS',
    'GRACE',
    'Google Earth Engine'
  ];

  const platformMilestones = [
    {
      title: 'Free Browser Access Across 399 Districts',
      detail: 'Covers all 34 provinces and 399 districts with 51 indicators across 7 hazard categories—requiring no login and no GIS training.'
    },
    {
      title: 'Bi-Weekly Climate & Water Risk Bulletins',
      detail: 'Published every two weeks in plain language, reaching 1,000+ practitioners across 200+ organizations (9 issues delivered in 2026).'
    },
    {
      title: 'Practitioner Training ("Read Afghanistan\'s Climate Risk Yourself")',
      detail: 'Free online training held on August 17, 2026 drew 108 registrants across 80+ organizations, building practical capacity to read district risk data directly.'
    },
    {
      title: 'AWAP Water Resources Presentation',
      detail: 'Presented on April 26, 2026 to the World Bank-chaired AWAP water resources management sub-group.'
    }
  ];

  return (
    <div className="w-full bg-white text-gray-900 font-sans">
      {/* 1. Page Header Banner with Satellite / Remote-Sensing Background */}
      <section className="relative w-full bg-[#0D241C] text-white py-20 lg:py-28 border-b-4 border-[#F59E0B] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/mirab/platform_hero_bg.jpg"
            alt="Satellite and remote-sensing landscape mapping water basins and terrain"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D241C]/95 via-[#0D241C]/85 to-[#0D241C]/65" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20">
          <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block mb-2">
            Joint MSSADO & Chashma-Sar Initiative
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl">
            Chashma-Sar Climate & Water Intelligence Platform
          </h1>
          <p className="text-gray-200 text-sm sm:text-base mt-4 max-w-2xl leading-relaxed">
            Afghanistan&apos;s first free, satellite-based multi-hazard climate and water intelligence platform—turning global satellite and forecast data into simple district-level indicators accessible via a free browser tool with no login or GIS training required.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href={PLATFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2.5"
            >
              <span>Launch Chashma-Sar Platform</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={BULLETINS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-full border border-white/25 transition-all inline-flex items-center gap-2"
            >
              <span>Read Risk Bulletins</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Key Platform Metrics Strip */}
      <section className="w-full bg-[#FDFBF7] py-12 border-b border-amber-100/60">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123E30] block">
                34
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1 block">
                Provinces Covered
              </span>
            </div>
            <div>
              <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#F59E0B] block">
                399
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1 block">
                Districts Mapped
              </span>
            </div>
            <div>
              <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123E30] block">
                51
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1 block">
                Climate & Water Indicators
              </span>
            </div>
            <div>
              <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0D9488] block">
                7
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1 block">
                Hazard Categories
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works & Satellite Pipeline */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block">
              Accessible Geospatial Intelligence
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123E30] tracking-tight">
              Turning Global Satellite & Forecast Data Into Local Action
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Jointly developed and operated by MSSADO and Chashma-Sar Consulting, the Chashma-Sar Platform turns global satellite and forecast data into simple district-level indicators accessible via a free browser tool with no login or GIS training required.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              It provides intelligence across 7 hazard categories across all 34 provinces and 399 districts, backed by a bi-weekly Climate & Water Risk Bulletin reaching 1,000+ practitioners across 200+ organizations.
            </p>

            <div className="pt-2 space-y-2.5">
              <div className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span>Free browser access with no login or GIS training required</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span>Covers 34 provinces, 399 districts, 51 indicators, and 7 hazard categories</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span>Paired with bi-weekly risk bulletins and free practitioner training</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#123E30] text-white rounded-2xl p-8 sm:p-10 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-[#F59E0B] flex items-center justify-center">
                  <Satellite className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#F59E0B] block">
                    Data & Cloud Processing
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">
                    Integrated Satellite & Model Inputs
                  </h3>
                </div>
              </div>

              <p className="text-gray-200 text-sm leading-relaxed mb-6">
                Global satellite and forecast datasets are processed on Google Earth Engine and translated into clear district-level indicators:
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {dataSources.map((source) => (
                  <span
                    key={source}
                    className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-200"
                  >
                    {source}
                  </span>
                ))}
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-xs text-gray-300">
                  <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span>National Coverage: 34 Provinces · 399 Districts</span>
                </div>
                <a
                  href={PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider text-[#F59E0B] hover:text-amber-300 inline-flex items-center gap-1.5 shrink-0"
                >
                  <span>Open Live Tool</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Seven Hazard Categories */}
      <section className="w-full bg-[#FDFBF7] py-16 lg:py-24 border-y border-amber-100/60">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block mb-2">
              Multi-Hazard Scope
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123E30] tracking-tight">
              7 Hazard Categories Across 51 Indicators
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-3">
              Select a category to highlight how the intelligence framework supports monitoring and risk reduction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hazardCategories.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategory(isSelected ? 'all' : cat.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer bg-white ${
                    isSelected
                      ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/20 shadow-md'
                      : 'border-gray-100 hover:border-amber-200 shadow-sm'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-[#123E30] flex items-center justify-center mb-4">
                    <IconComponent className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#123E30] mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {cat.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Bulletins, Training & Coordination */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-24">
        <div className="max-w-2xl mb-12">
          <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block mb-2">
            Reach & Capacity Building
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123E30] tracking-tight">
            From District Indicators to Practitioner Action
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            The platform anchors regular risk reporting, technical training sessions, and multi-stakeholder water and climate coordination across Afghanistan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platformMilestones.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-[#FDFBF7] border border-amber-100/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  {idx === 1 ? (
                    <FileSpreadsheet className="w-5 h-5 text-[#F59E0B] shrink-0" />
                  ) : idx === 2 ? (
                    <Users className="w-5 h-5 text-[#0D9488] shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-[#123E30] shrink-0" />
                  )}
                  <h3 className="font-heading text-lg font-bold text-[#123E30]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Bottom CTA */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-20 lg:pb-28">
        <div className="bg-[#0D241C] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block mb-2">
              Open Access & Practitioner Resources
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Explore District-Level Data on Chashma-Sar
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Visit the live Earth Engine platform to inspect indicators across Afghanistan&apos;s 399 districts, or browse MSSADO&apos;s projects and publications for field research and bulletins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={PLATFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-full shadow-lg transition-all inline-flex items-center gap-2"
            >
              <span>Open Earth Engine Platform</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-full border border-white/20 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>View Projects</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};