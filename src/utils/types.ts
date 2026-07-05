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
  loader?: boolean
}

export type DropdownProps = {
 name: string;
 value?: string;
 handleOnChange: (e:any) => void;
}

export type VisualizationProps = {
    array: ArrayType[];
    handleAnimationEnd?: (e:any) => void;
    ref?:any;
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
    x: number;
    zIndex: number;
}

export type CompareInstruction = {
    value: [number, number]
    key: 'compare';
    message?: string;
    currentArrayValue?: any
}
export type SwapInstruction = {
    value: [number, number]
    key: 'swap';
        message?: string;
}
export type SortedInstruction = {
    value: [number]
    key: 'sorted';
    message?: string;
}
export type InsertInstruction = {
    value: [number]
    key: 'insert';
    message?: string;
    currentArrayValue?: any
}
export type ShiftInstruction = {
    value: [number,number]
    key: 'shift';
    message?: string;
    currentArrayValue?: any
}

export type DivideInstruction = {
    value: [number,number, number,number]
    key: 'divide';
    message?: string;
    currentArrayValue?: any
}
export type WriteInstruction = {
    value: [number,number]
    key: 'write';
    message?: string;
    currentArrayValue?: any
}
export type CopyInstruction = {
    value: [number,number]
    key: 'copy';
    message?: string;
    currentArrayValue?: any
}

export type CurrentMinimumInstruction = {
    value: [number]
    key: 'currentMinimum';
    message?: string;
    currentArrayValue?: any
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