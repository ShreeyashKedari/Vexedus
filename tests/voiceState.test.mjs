import test from 'node:test';
import assert from 'node:assert/strict';
import {transitionVoiceStatus} from '../src/voiceState.js';
test('voice playback follows valid play, pause, resume, and stop states',()=>{let state='idle';state=transitionVoiceStatus(state,'START');assert.equal(state,'playing');state=transitionVoiceStatus(state,'PAUSE');assert.equal(state,'paused');state=transitionVoiceStatus(state,'RESUME');assert.equal(state,'playing');state=transitionVoiceStatus(state,'STOP');assert.equal(state,'idle')});
test('voice failure and unsupported browser states are explicit',()=>{assert.equal(transitionVoiceStatus('playing','ERROR'),'error');assert.equal(transitionVoiceStatus('idle','UNAVAILABLE'),'unavailable');assert.equal(transitionVoiceStatus('unavailable','START'),'unavailable')});
