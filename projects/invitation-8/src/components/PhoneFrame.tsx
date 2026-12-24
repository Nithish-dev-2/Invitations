import React from 'react';
import { DesktopBackdrop } from './DesktopBackdrop';

// Tablet/desktop shell: the invitation runs inside the iframe at a true mobile viewport,
// so it keeps the mobile aspect ratio and scrolls like a touch screen inside the frame.
export const PhoneFrame: React.FC = () => (
  <div className="fixed inset-0 bg-[#17090C] select-none">
    <DesktopBackdrop />

    {/* Left ambient text (wide screens) */}
    <div className="hidden xl:flex absolute left-10 2xl:left-20 top-1/2 -translate-y-1/2 w-64 flex-col items-start text-left pointer-events-none space-y-3 z-10 text-[#F4E7DF]">
      <div className="w-14 h-14 rounded-full border border-[#D8B17C]/60 flex items-center justify-center bg-[#321D20]/80 shadow-lg">
        <span className="font-serif font-bold text-[#D8B17C] text-lg tracking-wider">A &amp; K</span>
      </div>
      <span className="font-serif text-[11px] tracking-[0.32em] uppercase text-[#D8B17C] font-semibold">Wedding Invitation</span>
      <h2 className="font-serif text-2xl text-[#F4E7DF] leading-tight font-medium">Arjun &amp; Kiara</h2>
      <p className="font-sans text-xs text-[#D7B5AF] italic leading-relaxed">
        “A celebration of love, surrounded by our dearest family and friends.”
      </p>
    </div>

    {/* Right ambient text (wide screens) */}
    <div className="hidden xl:flex absolute right-10 2xl:right-20 top-1/2 -translate-y-1/2 w-64 flex-col items-end text-right pointer-events-none space-y-3 z-10 text-[#F4E7DF]">
      <span className="font-serif text-[11px] tracking-[0.3em] uppercase text-[#D8B17C] font-semibold">28 August 2025</span>
      <p className="font-serif text-base text-[#F4E7DF] italic">Rosewood Manor Estate</p>
      <span className="text-[#D8B17C] text-xs font-sans tracking-widest uppercase">Click envelope to open</span>
    </div>

    {/* Phone */}
    <div className="relative z-10 h-full grid place-items-center p-6">
      <div
        className="relative rounded-[52px] bg-[#0d0d10] p-[11px]"
        style={{
          boxShadow:
            '0 0 0 2px #3a3a40, 0 0 0 4px rgba(216,177,124,.4), 0 40px 90px rgba(0,0,0,.6), 0 0 60px rgba(216,177,124,.18)',
        }}
      >
        <span className="absolute -left-[6px] top-[120px] h-8 w-[4px] rounded-l bg-[#2a2a30]" />
        <span className="absolute -left-[6px] top-[175px] h-14 w-[4px] rounded-l bg-[#2a2a30]" />
        <span className="absolute -left-[6px] top-[245px] h-14 w-[4px] rounded-l bg-[#2a2a30]" />
        <span className="absolute -right-[6px] top-[200px] h-20 w-[4px] rounded-r bg-[#2a2a30]" />

        <div className="relative overflow-hidden rounded-[42px] bg-[#2a080f]">
          {/* iPhone-style black status bar with a floating dynamic island — sits above the invitation, never covers it */}
          <div className="relative h-[40px] flex items-center justify-between px-7 pointer-events-none select-none text-white" style={{ background: '#000' }}>
            <span className="text-[13px] font-semibold tracking-tight" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif' }}>9:41</span>
            <span className="absolute left-1/2 top-[7px] h-[27px] w-[100px] -translate-x-1/2 rounded-full bg-black ring-1 ring-[#2c2c31] flex items-center justify-end pr-[9px]"><span className="h-[9px] w-[9px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#3b4a6b_0%,#141821_60%,#000_100%)]" /></span>
            <span className="flex items-center gap-[5px]">
              <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
              <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor" aria-hidden="true"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.1-1.1A9.4 9.4 0 0 0 7.5.6 9.4 9.4 0 0 0 .9 3.2L2 4.3a7.8 7.8 0 0 1 5.5-2.1Zm0 3.2c1.2 0 2.3.4 3.2 1.2l1.1-1.1a6.3 6.3 0 0 0-8.6 0l1.1 1.1c.9-.8 2-1.2 3.2-1.2Zm0 3.2c.4 0 .8.2 1.1.4L7.5 10.1 6.4 9c.3-.3.7-.4 1.1-.4Z" /></svg>
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none" aria-hidden="true"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" opacity="0.45" /><rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" /><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" opacity="0.5" /></svg>
            </span>
          </div>
          <iframe
            src={window.location.href}
            title="Arjun & Kiara Wedding Invitation"
            allow="autoplay; fullscreen"
            className="block border-0"
            style={{ width: 390, height: 'min(804px, calc(100vh - 112px))' }}
          />
        </div>
      </div>
    </div>
  </div>
);
