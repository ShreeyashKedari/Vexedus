import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProgressFrom,saveProgressTo} from '../src/progressCore.js';
function memoryStorage(){const values=new Map();return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,String(value))}}
test('progress survives a storage round trip with a bounded assessment score',()=>{const storage=memoryStorage();const value={completed:[0,2,4],position:4,score:100,milestones:['experiment','clock']};saveProgressTo(storage,'test',value);assert.deepEqual(loadProgressFrom(storage,'test'),value)});
test('invalid or malformed stored progress falls back to safe defaults',()=>{const storage=memoryStorage();storage.setItem('test','not-json');assert.deepEqual(loadProgressFrom(storage,'test'),{completed:[],position:0,score:null,milestones:[]});storage.setItem('test',JSON.stringify({completed:[-1,9,1],position:99,score:125,milestones:[3,'ok']}));assert.deepEqual(loadProgressFrom(storage,'test'),{completed:[1],position:4,score:100,milestones:['ok']})});
