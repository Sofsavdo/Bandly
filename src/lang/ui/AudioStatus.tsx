import { Loader2, VolumeX } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { L } from '../../i18n';
import { audioSnapshot, audioState, retryAudio, subscribeAudio } from '../audio';

/** Ovoz holatini ko'rsatadi: yuklanmoqda / yuklanmadi / brauzer to'sdi. Jim qolib ketmaydi — qayta urinish tugmasi bor. */
export function AudioStatus() {
  useSyncExternalStore(subscribeAudio, audioSnapshot, audioSnapshot);
  const s = audioState();
  if (s === 'idle') return null;
  if (s === 'loading') return <div className="audio-status" role="status"><Loader2 size={16} className="spin" aria-hidden="true" /> {L('Ovoz yuklanmoqda…')}</div>;
  return (
    <div className="audio-status bad" role="status">
      <VolumeX size={16} aria-hidden="true" /> {s === 'blocked' ? L('Brauzer ovozni to‘sdi.') : L('Ovoz yuklanmadi (internet sekin bo‘lishi mumkin).')}
      <button type="button" className="btn sm" onClick={retryAudio}>{L('Ovozni yoqish')}</button>
    </div>
  );
}
