import type { ComponentProps } from "react";

export type AlgorithmDropdownType = {
    value: string;
    label: string
} 

export type DropDownType = {
    id:string
} 

export type ButtonFieldType = {
    label: string;
    onClick: () => void;
    loader?: boolean
} 

export type InputFieldType = ComponentProps<'input'> & {
  label?: string; 
  type: string;
  name: string;
  placeholder: string;
};

export type ButtonProps = ComponentProps<'button'>  & {
  label: string;
  loader?: boolean;
  uitype?: string;
}

export type DropdownProps = {
 name: string;
 value?: string;
 handleOnChange: (e:any) => void;
}
export type MovingValue = {
 startx?:number;
 x?:number;
 endx?:number; 
 value:number;
 visible?: boolean;
}

export type VisualizationProps = {
    array: ArrayType[];
    handleFloatingAnimationEnd?: (e:any) => void;
    handleSwapAnimationEnd?: (e:any) => void;
    ref?:any;
    movingValue:MovingValue;
    duration?: number;
}

export type ArrayGenerationForm =  {
    arraySize: string;
}

export interface VisualizerForm {
    speed: string;
    algorithm: string
}

export type CurrentStateType  = 'normal' | 'compare' | 'swap' | 'sorted' | 'insert' | 'shift' | 'write' | 'copy' | 'divide' | 'currentMinimum'

export type ArrayType =  {
    id: number;
    value: number;
    currentState: CurrentStateType;
    startX?: number;
    x: number;
    endX?: number;
    zIndex: number;
    display?:boolean
}

export type CompareInstruction = {
    value: [number, number]
    key: 'compare';
    message?: string;
    currentValue?: number;
    x?:{a:number,b:number}
}
export type SwapInstruction = {
    value: [number, number]
    key: 'swap';
        message?: string;
         currentValue?: number;
    x?:{a:number,b:number}
}
export type SortedInstruction = {
    value: [number]
    key: 'sorted';
    message?: string;
     currentValue?: number;
    x?:{a:number,b:number}
}
export type InsertInstruction = {
    value: [number]
    key: 'insert';
    message?: string;
     currentValue?: number;
    x?:{a:number,b:number}
}
export type ShiftInstruction = {
    value: [number,number]
    key: 'shift';
    message?: string;
    previousValue?: number;
    currentValue?: number;
    x?:{a:number,b:number}
}

export type DivideInstruction = {
    value: [number,number, number,number]
    key: 'divide';
    message?: string;
     currentValue?: number;
    x?:{a:number,b:number}
}
export type WriteInstruction = {
    value: [number,number]
    key: 'write';
    message?: string;
    previousValue?: number;
    currentValue?: number;
    x?:{a:number,b:number}
}
export type CopyInstruction = {
    value: [number,number]
    key: 'copy';
    message?: string;
     currentValue?: number;
    x?:{a:number,b:number}
}

export type CurrentMinimumInstruction = {
    value: [number]
    key: 'currentMinimum';
    message?: string;
     currentValue?: number;
    x?:{a:number,b:number}
}

export type ResetInstruction = {
    key: 'reset';
    message?: string;
}

export type Instruction = CompareInstruction | SwapInstruction 
                          | SortedInstruction | ResetInstruction 
                          | ShiftInstruction | InsertInstruction
                          | DivideInstruction | WriteInstruction | CopyInstruction | CurrentMinimumInstruction

export type FinalSortingResponse = {
    instructions: Instruction[];
    statistics: Statistics,
    metaData?: any
}

export type EngineState =
  | "idle"
  | "running"
  | "paused"
  | "finished";


  export type Statistics = {
    algorithm?: string;
    comparisons?: number;
    swaps?: number;
    message?: string;
    speed?: string;
    current?: string;
    total?: number;
    progress?: string;
    elapsedTime?: string;
    shift?: number;  
    insert?: number;    
    divide?: number;
    write?: number;
    copy?: number;
    currentMinimum?: number;                                                                                                                     
}

export const barColors: Record<string, string> = {
  normal:         'bg-slate-500',   // #64748b — idle, default
  compare:        'bg-amber-400',   // #fbbf24 — actively being compared
  currentMinimum: 'bg-yellow-300',  // #fde047 — tracked min (selection sort) — lighter than compare, distinct
  swap:           'bg-rose-500',    // #f43f5e — actively swapping positions
  shift:          'bg-orange-400',  // #fb923c — shifting element right (insertion sort)
  insert:         'bg-pink-500',    // #ec4899 — inserting into final slot
  write:          'bg-cyan-500',    // #06b6d4 — writing a value (merge sort output, etc.)
  copy:           'bg-sky-400',     // #38bdf8 — copying to temp/aux array
  divide:         'bg-violet-400',  // #a78bfa — partition/split boundary marker (quick/merge sort)
  sorted:         'bg-[#534ab7]',   // your brand purple — final, confirmed in place
}