import type {Progress} from './progress';
export const EMPTY_PROGRESS:Readonly<Progress>;
export function loadProgressFrom(storage:Pick<Storage,'getItem'>,key:string):Progress;
export function saveProgressTo(storage:Pick<Storage,'setItem'>,key:string,progress:Progress):void;
