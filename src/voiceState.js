const transitions={idle:{START:'playing',UNAVAILABLE:'unavailable'},playing:{PAUSE:'paused',STOP:'idle',ENDED:'idle',ERROR:'error'},paused:{RESUME:'playing',STOP:'idle',START:'playing',UNAVAILABLE:'unavailable'},error:{START:'playing',STOP:'idle'},unavailable:{}};
export function transitionVoiceStatus(current,event){return transitions[current]?.[event]??current}
