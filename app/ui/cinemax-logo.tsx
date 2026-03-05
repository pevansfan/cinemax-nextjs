
import { geistSans, geistMono } from '@/app/ui/fonts';

export default function CinemaxLogo() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.variable}  leading-none text-white`}
    >
      <p className="text-[24px] uppercase tracking-[3px]">Cinemax</p>
    </div>
  );
}
