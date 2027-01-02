'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isAssetShebaOpen, setIsAssetShebaOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Employees', path: '/admin/employees' },
    { name: 'Attendance', path: '/admin/attendance' },
    { name: 'Reports', path: '/admin/reports' },
    { name: 'QR Code', path: '/admin/qr-code' },
    { name: 'Settings', path: '/admin/settings' },
  ];

  return (
    <aside className="flex max-h-[55svh] w-full shrink-0 flex-col bg-[#0c0c0e] border-b border-[#1e1e22] p-4 select-none md:h-dvh md:max-h-none md:w-64 md:border-b-0 md:border-r md:p-6">
      <div className="flex min-h-0 flex-1 flex-col">
        <h1 className="mb-4 shrink-0 text-xl font-bold tracking-tight text-white md:mb-8">
          Employee Management System
        </h1>

        <nav aria-label="Admin navigation" className="min-h-0 flex-1 space-y-1.5 overflow-y-auto overscroll-contain pr-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-white hover:bg-[#18181b]'
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <div>
            <button
              type="button"
              aria-expanded={isAssetShebaOpen}
              onClick={() => setIsAssetShebaOpen((isOpen) => !isOpen)}
              className="flex w-full items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 transition-all duration-150 hover:text-white hover:bg-[#18181b]"
            >
              <span>Asset Sheba</span>
              <span aria-hidden="true">{isAssetShebaOpen ? '−' : '+'}</span>
            </button>
            {isAssetShebaOpen && (
              <div className="ml-4 mt-1 space-y-1 border-l border-[#27272a] pl-3">
                <a
                  href="https://docs.google.com/spreadsheets/d/1eD55cHrhUmiGJDkqwhnTUyxITT6aCy5z/edit?usp=sharing&ouid=113304179626409666278&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  DITF Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1iAOArY0bVLtgzHKPM9IjXg6icle1G0zR/edit?gid=1095367247#gid=1095367247"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Mymensingh Business Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1Ytr5zmHbHzOlf2e60x5FAAL1n23CS0sO7fkrYWWbXxs/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Mymensingh Netrokona Business Card Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1h0HBxL735NynvXpIgmtua-zoRcw4RXfG9KpbsCWF0wU/edit?gid=0#gid=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Content Tracker
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1SmPwBit7dYb57PWlxJlVu--oCy08P2dC?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Potencial Leads From Competitor
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1OCebruE4yq1PJnJf6Nirk1ZSFVgz7Lkn/edit?usp=sharing&ouid=117543547447668678687&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Real Estate Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1GQSQW2-jKe7nSQ9dZGXivCPE_vbAVL5T/edit?usp=sharing&ouid=117543547447668678687&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Furniture Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1c4LyRrlKdlYYixUVaBfCVe-slOxJ43GN/edit?usp=sharing&ouid=117543547447668678687&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Electronics Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1VIFDj7O1b_5gCLr9pHd7Si_-cdsilc93jYeiAXTw1T0/edit?gid=2001#gid=2001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Web and Apps Task Tracker
                </a>
                <a
                  href="https://forms.gle/z7qf1F9JKcRbu99y5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  BP Form
                </a>
                <a
                  href="/bp-leads-30-nov.xlsx"
                  download
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  BP Leads 30 Nov
                </a>
                <a
                  href="/bp-leads-29-nov.xlsx"
                  download
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  BP Leads 29 Nov
                </a>
                <a
                  href="/salon-calling-tracker.xlsx"
                  download
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Salon calling tracker
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1zf2Nns8y5KXX_l06gtBfnPiGgnfUL_9VctVKJZXn45s/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Client Service Sheet
                </a>
                <a
                  href="https://app.clickup.com/1100380000034927/v/l/6-1100380000212744-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  It’s CRM Click Up
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1GsNbK1DrgyjyvuFtP9mDseCPwEaMzpqD/edit?gid=356596419#gid=356596419"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Daily Leads
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1sHCUze2anix0meGwy882OjZB-MhiYG2yzU7J1WQ8GWE/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Leads Follow Up
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1zMSGhbJLYXjAzNZyszLPlcvkLjJ5H8jr05QklnuPkdU/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Lead Sheet
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1GwXepgvj3ZtPGz_4ni-pY3NGrIb8NGu_/edit?usp=sharing&ouid=113304179626409666278&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Prospect Lead Sheet
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/14C2OfqHQQCWk-ZvFKq2TlLIG37fPuai3CogVRlomhTc/edit?gid=1466703151#gid=1466703151"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Daily Leads Update
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1PF9VEfgD_U13PZCKjykaLX8f9JQiRLv7/edit?gid=924638707#gid=924638707"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Marketing Expenses
                </a>
                <a
                  href="https://docs.google.com/spreadsheets/d/1kLQrtHu8g3453BrvTuwOst1Daal2XD5MtAp6rTpA6RA/edit?gid=0#gid=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  Office Expenses
                </a>
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-[#1e1e22] pt-3 mt-3 md:pt-4 md:mt-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 text-white flex items-center justify-center font-bold text-xs ring-1 ring-zinc-700">
            N
          </div>
          <span className="text-sm font-medium text-zinc-300">Admin</span>
        </div>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = '/login';
          }}
          className="text-red-500 hover:text-red-400 font-medium text-xs transition-colors px-2 py-1 rounded hover:bg-red-500/10"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
