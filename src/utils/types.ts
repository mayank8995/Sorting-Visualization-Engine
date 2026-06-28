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
}

export type ArrayGenerationForm =  {
    arraySize: string;
}

export interface VisualizerForm {
    speed: string;
    algorithm: string
}

export type ArrayType =  {
    value: number;
}