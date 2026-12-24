import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectVrCapabilities} from '../src/vrCapabilities.js';
test('detects the desktop fallback without inventing WebXR support',()=>assert.deepEqual(inspectVrCapabilities({}),{deviceOrientation:false,requiresOrientationPermission:false,webXRApi:false}));
test('detects phone orientation and permission-gated iOS browsers',()=>{const DeviceOrientationEvent=()=>{};DeviceOrientationEvent.requestPermission=()=>Promise.resolve('granted');assert.deepEqual(inspectVrCapabilities({DeviceOrientationEvent}),{deviceOrientation:true,requiresOrientationPermission:true,webXRApi:false})});
test('detects available WebXR API without assuming a headset session succeeds',()=>assert.equal(inspectVrCapabilities({navigator:{xr:{isSessionSupported(){}}}}).webXRApi,true));
