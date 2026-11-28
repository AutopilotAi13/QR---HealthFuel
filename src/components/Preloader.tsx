import { useEffect, useState } from 'react';
import monogram from '@/assets/HF_Monogram.png';
import { useAuth } from '@/lib/auth';
import { useMenuBoot } from '@/lib/menuBoot';

export default function Preloader() {
  const { loading: authLoading } = useAuth();
  const { ready, error, retry } = useMenuBoot();
  const done = !authLoading && (ready || error);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setRemoved(true), 700);
    return () => clearTimeout(t);
  }, [done]);

  if (removed) return null;

  return (
    <div
      role="status"
      aria-label="Loading Health Fuel"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#1A1A1A] transition-opacity duration-500 ease-out ${
        done ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div className="preloader-ring absolute inset-0 rounded-full border-2 border-avocado-500/20 border-t-avocado-500 animate-spin" />
          <img
            src={monogram}
            alt="Health Fuel monogram"
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none"
            draggable={false}
          />
        </div>

        {error && (
          <div className="mt-8 flex flex-col items-center gap-3 px-6 text-center animate-fade-in">
            <p className="text-cream-100/70 text-sm">
              We couldn't load the menu. Please check your connection and try again.
            </p>
            <button
              onClick={retry}
              className="bg-avocado-500 hover:bg-avocado-400 text-cream-50 text-sm font-semibold rounded-lg px-5 py-2 transition-colors"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
