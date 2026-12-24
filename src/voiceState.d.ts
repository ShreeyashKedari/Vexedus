export type VoiceStatus='idle'|'playing'|'paused'|'unavailable'|'error';
export type VoiceEvent='START'|'PAUSE'|'RESUME'|'STOP'|'ENDED'|'ERROR'|'UNAVAILABLE';
export function transitionVoiceStatus(current:VoiceStatus,event:VoiceEvent):VoiceStatus;
