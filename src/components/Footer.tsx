import { Link } from 'react-router-dom';
import { ExternalLink, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { NexathonMonogram } from './DomainIllustrations';

export function Footer() {
  return (
    <footer className="no-print border-t border-white/10 bg-[#050507] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <NexathonMonogram className="h-9 w-9" />
              <div>
                <span className="block font-display text-lg font-extrabold text-[#FFFFFF]">
                  {siteConfig.eventName}
                </span>
                <span className="block font-mono-tech text-[10px] tracking-widest text-[#B794F6] uppercase">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              Organised by {siteConfig.organiser}, {siteConfig.venueFull}.
            </p>
            <p className="mt-2 font-mono-tech text-xs text-[#B794F6]">
              {siteConfig.finaleDateLabel} · {siteConfig.finaleTimeLabel} ·{' '}
              {siteConfig.finaleModeLabel}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#FFFFFF]">
              Portal Directory
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#A1A1AA]">
              <li>
                <Link to="/challenges" className="hover:text-[#FFFFFF]">
                  All 30 Challenges
                </Link>
              </li>
              <li>
                <Link to="/domains" className="hover:text-[#FFFFFF]">
                  Explore Domains
                </Link>
              </li>
              <li>
                <Link to="/hard" className="hover:text-[#FFFFFF]">
                  Hard Challenges
                </Link>
              </li>
              <li>
                <Link to="/medium" className="hover:text-[#FFFFFF]">
                  Medium Challenges
                </Link>
              </li>
              <li>
                <Link to="/pdf-library" className="hover:text-[#FFFFFF]">
                  PDF Library
                </Link>
              </li>
              <li>
                <Link to="/guidelines" className="hover:text-[#FFFFFF]">
                  Guidelines
                </Link>
              </li>
              <li>
                <Link to="/event" className="hover:text-[#FFFFFF]">
                  Event Details
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFFFFF]">
                  About Techverse
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF]">
              Venue & Official Source
            </h3>
            <div className="mt-3 space-y-3 text-sm text-[#A1A1AA]">
              <div>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#B794F6] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#FF244F]" />
                  <span>IPS Academy, Indore Map</span>
                </a>
              </div>

              {siteConfig.originalUnstopListingUrl && (
                <div>
                  <a
                    href={siteConfig.originalUnstopListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#8B5CF6] hover:underline"
                  >
                    <span>Event Listing (Unstop)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            {siteConfig.eventName} · {siteConfig.organiser} ·{' '}
            {siteConfig.venueFull}
          </p>
          <p>Official Participant Edition Problem Statement Bank (16 pages).</p>
        </div>
      </div>
    </footer>
  );
}
