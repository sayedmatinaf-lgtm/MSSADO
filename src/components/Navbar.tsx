/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Facebook, Linkedin, Youtube, Menu, X, Phone, MapPin, Search, ChevronDown, SatelliteDish} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenDonate?: () => void;
}

export const NAV_ITEMS = [
  { name: 'HOME', id: 'home' },
  { name: 'ABOUT US', id: 'about' },
  { name: 'FOCUS AREA', id: 'focus-area' },
  { name: 'PROJECTS', id: 'projects' },
  { name: 'MEDIA', id: 'media' },
  { name: 'CONTACT', id: 'contact' },
  { name: 'PLATFORM', id: 'platform' }
];

const [home, about, focus, projects, media, contact, platform] = NAV_ITEMS;

const navigation = [
  { ...home, items: [] },
  { name: 'ORGANIZATION', id: 'organization', items: [about, media] },
  { name: 'OUR WORK', id: 'our-work', items: [focus, projects] },
  { ...platform, items: [] },
  { ...contact, items: [] },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setOpenGroup(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleLinkClick('projects');
      setSearchOpen(false);
    }
  };

  // Determine active item
  const isItemActive = (id: string) => {
    if (currentPage === id) return true;
    if (currentPage.startsWith('focus-') && id === 'focus-area') return true;
    if (currentPage.startsWith('project-') && id === 'projects') return true;
    return false;
  };

  const renderNavigation = (mobile: boolean) =>
    navigation.map(({ name, id, items }) => {
      const grouped = items.length > 0;
      const expanded = openGroup === id;
      const active = grouped ? items.some((item) => isItemActive(item.id)) : isItemActive(id);
      const layout = mobile ? 'w-full justify-between text-sm' : 'whitespace-nowrap';

      return (
        <div
          key={id}
          className="relative"
          onBlur={(event) => {
            if (!mobile && expanded && !event.currentTarget.contains(event.relatedTarget)) {
              setOpenGroup(null);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && expanded) {
              event.currentTarget.querySelector('button')?.focus();
              setOpenGroup(null);
            }
          }}
        >
          <button
            type="button"
            aria-expanded={grouped ? expanded : undefined}
            aria-current={currentPage === id ? 'page' : undefined}
            onClick={() => {
              if (grouped) setOpenGroup(expanded ? null : id);
              else handleLinkClick(id);
            }}
            className={`relative flex items-center gap-1.5 py-2 text-left font-bold tracking-wider cursor-pointer hover:text-[#123E30] ${layout} ${active ? 'text-[#123E30]' : 'text-gray-600'}`}
          >
            {name}
            {grouped && <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />}
            {active && !mobile && (
              <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#F59E0B]" />
            )}
          </button>
          {expanded && (
            <ul className={mobile
              ? 'ml-2 border-l border-gray-200 pl-3'
              : 'absolute left-0 top-full z-50 min-w-44 rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg'}
            >
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={currentPage === item.id ? 'page' : undefined}
                    onClick={() => handleLinkClick(item.id)}
                    className={`block w-full whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-xs font-bold tracking-wider cursor-pointer hover:bg-amber-50 hover:text-[#123E30] ${isItemActive(item.id) ? 'bg-amber-50 text-[#123E30]' : 'text-gray-600'}`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    });

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      {/* 1. Charius Dark Teal Announcement Bar */}
      <div className="bg-[#123E30] text-gray-200 text-xs py-2 px-6 lg:px-20 border-b border-white/10 hidden sm:block">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* Left: Contact Info */}
          <div className="flex items-center gap-6">
            <a
              href="tel:+93796645685"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>+93 796645685</span>
            </a>
            <div className="flex items-center gap-1.5 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Herat & Kabul, Afghanistan</span>
            </div>
          </div>

          {/* Right: Social Media Icons */}
          <div className="flex items-center gap-4 text-gray-300">
            <span className="text-[11px] text-gray-400">Follow Us:</span>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#F59E0B] transition-colors p-0.5"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#F59E0B] transition-colors p-0.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:text-[#F59E0B] transition-colors p-0.5"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 h-[88px] flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-3.5 focus:outline-hidden cursor-pointer group text-left"
            aria-label="MSSADO Homepage"
          >
            <img
              src="/assets/mirab/logo.png"
              alt="MSSADO Logo"
              className="w-12 h-12 md:w-14 md:h-14 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-2xl tracking-tight text-[#123E30] leading-none">
                MSSADO
              </span>
              <span className="text-[10px] text-[#F59E0B] font-bold tracking-wider uppercase mt-0.5">
                climate, Water, Early Warning and DRR
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-[13px] lg:flex xl:gap-8">
          {renderNavigation(false)}
        </nav>

        {/* Right Action Zone: Search + Donate Button */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Search Toggle */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-600 hover:text-[#123E30] hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              aria-label="Search causes"
            >
              <Search className="w-4 h-4" />
            </button>
            {searchOpen && (
              <form
                onSubmit={handleSearchSubmit}
                className="absolute right-0 top-11 bg-white shadow-xl rounded-xl p-2 border border-gray-100 flex items-center gap-2 w-64 z-50 animate-fade-in"
              >
                <input
                  type="text"
                  placeholder="Search causes & projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#F59E0B]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-[#123E30] text-white p-1.5 rounded-lg text-xs font-semibold cursor-pointer shrink-0"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Platform  */}
          <button
            type="button"
            onClick={() => window.open("https://chashma-490208.projects.earthengine.app/view/chashma-sar", "_blank", "noopener,noreferrer")}
            className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2 cursor-pointer group"
          >
            <span>Platform</span>
            <SatelliteDish className="w-3.5 h-3.5  group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setOpenGroup(null);
            }}
            aria-expanded={mobileMenuOpen}
            className="p-2 text-gray-700 hover:text-black focus:outline-hidden cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5 shadow-xl space-y-4 animate-fade-in">
          <nav aria-label="Main navigation" className="space-y-1">
            {renderNavigation(true)}
          </nav>
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-gray-600">
            <span className="text-xs text-gray-500">Contact: +93 796645685</span>
            <div className="flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
