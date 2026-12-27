import { Volume2, VolumeX } from 'lucide-react';
import {
  getMusicToggleAriaLabel,
  getMusicToggleLabel,
} from '../utils/storyFlow';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={getMusicToggleAriaLabel(isPlaying)}
      aria-pressed={isPlaying}
      data-testid="music-toggle"
      className="fixed top-[max(0.625rem,env(safe-area-inset-top))] right-3 z-[60] inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e8b4a0]/55 bg-white/82 px-3.5 py-1.5 text-xs font-semibold text-[#3b1c36] shadow-[0_10px_26px_-12px_rgba(92,30,76,0.3)] backdrop-blur-md transition-all duration-200 hover:bg-white active:scale-95 whitespace-nowrap shrink-0 sm:top-3 sm:right-6 sm:min-h-[42px] sm:px-4"
    >
      <span>{getMusicToggleLabel(isPlaying)}</span>
      {isPlaying ? (
        <Volume2 className="h-3.5 w-3.5 text-[#d93f78]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#8a5e7f]" aria-hidden="true" />
      )}
    </button>
  );
}
