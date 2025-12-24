'use client';

import { useState, useCallback, memo, useRef } from 'react';
import { phoneCountries, generatePhones, type PhoneCountry } from '@/lib/phoneCountries';
import { NavigationMenu, MenuButton } from '@/components/NavigationMenu';

const ICON_PATHS: Record<string, React.ReactElement> = {
  phone: <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>,
  copy: <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>,
  check: <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>,
  refresh: <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>,
  chevronDown: <path d="M7 10l5 5 5-5z"/>,
  download: <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>,
  delete: <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
};

const Icon = memo(({ name, className = "w-6 h-6" }: { name: string; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">{ICON_PATHS[name]}</svg>
));
Icon.displayName = 'Icon';

const haptic = (duration: number = 15) => {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(duration);
  }
};

interface PhoneCardProps {
  phone: string;
  index: number;
  onCopy: (phone: string) => void;
  copiedPhone: string | null;
}

const PhoneCard = memo(({ phone, index, onCopy, copiedPhone }: PhoneCardProps) => {
  const isCopied = copiedPhone === phone;

  return (
    <div
      onClick={() => onCopy(phone)}
      className={`group relative flex items-center justify-between px-4 py-3.5 rounded-[14px] cursor-pointer transition-all duration-200 touch-manipulation border ${
        isCopied
          ? 'bg-blue-500/20 border-blue-500/30'
          : 'bg-black/30 border-white/20 active:bg-white/15'
      }`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <span className="text-[14px] font-semibold text-white/60 w-8 shrink-0 drop-shadow-md">
          {index + 1}
        </span>
        <span className="text-[16px] font-mono font-semibold text-white drop-shadow-md truncate">
          {phone}
        </span>
      </div>

      <div className="shrink-0 ml-3">
        {isCopied ? (
          <div className="flex items-center gap-1.5 text-[#34C759]">
            <Icon name="check" className="w-4 h-4" />
            <span className="text-[13px] font-semibold drop-shadow-md">已复制</span>
          </div>
        ) : (
          <Icon name="copy" className="w-4 h-4 text-white/60 group-hover:text-white/80" />
        )}
      </div>
    </div>
  );
});
PhoneCard.displayName = 'PhoneCard';

export default function PhoneGeneratorPage() {
  const [selectedCountry, setSelectedCountry] = useState<PhoneCountry>(phoneCountries[0]);
  const [count, setCount] = useState<number>(10);
  const [phones, setPhones] = useState<string[]>([]);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const copyTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleGenerate = useCallback(() => {
    haptic(50);
    const validCount = Math.max(1, Math.min(count, 1000));
    const generated = generatePhones(selectedCountry, validCount);
    setPhones(generated);
    setCopiedPhone(null);
  }, [selectedCountry, count]);

  const handleCopyPhone = useCallback(async (phone: string) => {
    haptic(30);
    try {
      await navigator.clipboard.writeText(phone);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      setCopiedPhone(phone);
      copyTimerRef.current = setTimeout(() => setCopiedPhone(null), 1500);
    } catch (error) {
      console.error('Copy failed:', error);
      haptic(50);
    }
  }, []);

  const handleCopyAll = useCallback(async () => {
    haptic(30);
    if (phones.length === 0) return;
    try {
      await navigator.clipboard.writeText(phones.join('\n'));
      setCopiedPhone('all');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedPhone(null), 1500);
    } catch (error) {
      console.error('Copy all failed:', error);
      haptic(50);
    }
  }, [phones]);

  const handleDownload = useCallback(() => {
    haptic(30);
    if (phones.length === 0) return;

    const blob = new Blob([phones.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `phones_${selectedCountry.name}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [phones, selectedCountry]);

  const handleClear = useCallback(() => {
    haptic(30);
    setPhones([]);
    setCopiedPhone(null);
  }, []);

  return (
    <div className="min-h-screen relative font-sans text-white pb-10 selection:bg-blue-400/30 overflow-x-hidden">
      <div className="relative z-10">
        <header className="fixed top-0 left-0 right-0 h-[52px] z-40 flex items-center justify-between px-4 pt-2 transition-all duration-300">
          <h1 className="text-[17px] font-semibold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            手机号生成器
          </h1>
          <MenuButton onClick={() => { haptic(20); setShowMenu(true); }} />
        </header>

        <main className="max-w-[420px] mx-auto px-5 pt-20 pb-10 space-y-6">
          <section className="bg-black/30 rounded-[20px] overflow-hidden border border-white/20 shadow-xl p-5 space-y-4">
            <div className="relative">
              <label className="block text-[13px] font-medium text-white/80 mb-2 tracking-tight drop-shadow-md">
                选择国家/地区
              </label>
              <button
                onClick={() => {
                  haptic(20);
                  setShowCountryDropdown(!showCountryDropdown);
                }}
                className="w-full flex items-center justify-between px-4 py-3.5 bg-black/40 border border-white/20 rounded-[14px] text-white transition-all active:bg-white/10 touch-manipulation"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-semibold drop-shadow-md">
                    {selectedCountry.name}
                  </span>
                  <span className="text-[14px] text-white/60 drop-shadow-md">
                    {selectedCountry.dialCode}
                  </span>
                </div>
                <Icon
                  name="chevronDown"
                  className={`w-5 h-5 text-white/60 transition-transform duration-300 ${
                    showCountryDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showCountryDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-black/40 backdrop-blur-xl border border-white/20 rounded-[16px] overflow-hidden shadow-2xl z-50">
                  {phoneCountries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        haptic(20);
                        setSelectedCountry(country);
                        setShowCountryDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3.5 transition-all active:bg-white/10 touch-manipulation ${
                        selectedCountry.code === country.code
                          ? 'bg-blue-500/20 text-[#409CFF]'
                          : 'text-white'
                      }`}
                    >
                      <span className="text-[15px] font-medium drop-shadow-md">
                        {country.name}
                      </span>
                      <span className="text-[14px] text-white/60 drop-shadow-md">
                        {country.dialCode}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-[13px] font-medium text-white/80 mb-2 tracking-tight drop-shadow-md">
                生成数量 (1-1000)
              </label>
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(Math.max(1, Math.min(1000, parseInt(e.target.value) || 1)))}
                min="1"
                max="1000"
                className="w-full px-4 py-3.5 bg-black/40 border border-white/20 rounded-[14px] text-[16px] text-white placeholder-white/40 focus:ring-2 focus:ring-white/30 focus:bg-black/50 transition-colors caret-[#007AFF] outline-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              className="w-full py-4 rounded-[16px] bg-gradient-to-b from-[#007AFF]/90 to-[#0055b3]/90 shadow-[0_0_20px_rgba(0,122,255,0.4)] border border-white/20 flex items-center justify-center gap-2.5 touch-manipulation transition-all duration-200 active:scale-[0.96]"
            >
              <Icon name="phone" className="w-5 h-5 text-white/90 drop-shadow-sm" />
              <span className="text-[17px] font-semibold tracking-tight text-white drop-shadow-md">
                生成手机号
              </span>
            </button>
          </section>

          {phones.length > 0 && (
            <>
              <div className="flex items-center justify-between px-2">
                <span className="text-[14px] font-medium text-white/80 drop-shadow-md">
                  共 {phones.length} 个号码
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopyAll}
                    className={`px-4 py-2 rounded-[12px] text-[14px] font-semibold transition-all active:scale-95 touch-manipulation flex items-center gap-1.5 ${
                      copiedPhone === 'all'
                        ? 'bg-[#34C759]/30 text-[#34C759] border border-[#34C759]/40'
                        : 'bg-black/30 text-white/80 border border-white/20'
                    }`}
                  >
                    <Icon name={copiedPhone === 'all' ? 'check' : 'copy'} className="w-4 h-4" />
                    {copiedPhone === 'all' ? '已复制' : '全部复制'}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="px-4 py-2 rounded-[12px] bg-black/30 text-white/80 border border-white/20 text-[14px] font-semibold transition-all active:scale-95 touch-manipulation flex items-center gap-1.5"
                  >
                    <Icon name="download" className="w-4 h-4" />
                    下载
                  </button>
                  <button
                    onClick={handleClear}
                    className="px-4 py-2 rounded-[12px] bg-black/30 text-white/80 border border-white/20 text-[14px] font-semibold transition-all active:scale-95 touch-manipulation"
                  >
                    <Icon name="delete" className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <section className="space-y-2">
                {phones.map((phone, index) => (
                  <PhoneCard
                    key={`${phone}-${index}`}
                    phone={phone}
                    index={index}
                    onCopy={handleCopyPhone}
                    copiedPhone={copiedPhone}
                  />
                ))}
              </section>
            </>
          )}

          <footer className="pt-4 text-center">
            <p className="text-[12px] text-white/80 font-medium tracking-tight drop-shadow-md">
              当前支持 {phoneCountries.length} 个国家/地区
            </p>
          </footer>
        </main>
      </div>

      <NavigationMenu isOpen={showMenu} onClose={() => setShowMenu(false)} />
    </div>
  );
}
