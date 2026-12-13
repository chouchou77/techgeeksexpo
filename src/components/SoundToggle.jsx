import { Volume2, VolumeX } from 'lucide-react'

export default function SoundToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-panel/80 px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 shadow-lg backdrop-blur-xl transition hover:border-neon/30 hover:text-white sm:bottom-6 sm:right-6"
      aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}
      title={enabled ? 'Sound on' : 'Sound off'}
    >
      {enabled ? (
        <Volume2 className="h-4 w-4 text-neon" />
      ) : (
        <VolumeX className="h-4 w-4 text-white/35" />
      )}
      <span className="hidden sm:inline">{enabled ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
