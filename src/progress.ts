export type Progress={completed:number[]; position:number; score:number|null; milestones:string[]};
import {EMPTY_PROGRESS,loadProgressFrom,saveProgressTo} from './progressCore.js';
const KEY='vexedus-progress-v1';
export const loadProgress=():Progress=>loadProgressFrom(localStorage,KEY);
export const saveProgress=(p:Progress)=>saveProgressTo(localStorage,KEY,p);
export const emptyProgress=():Progress=>({...EMPTY_PROGRESS,completed:[],milestones:[]});
