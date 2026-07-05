
import type { ArrayType, FinalSortingResponse, Instruction, Statistics } from "../utils/types";
export function bubbleSort(arr:ArrayType[]){
    const finalInstructionsArray: Instruction[] = [];
    const statistics: Statistics = {comparisons: 0, swaps: 0};

    for(let i=0; i < arr.length - 1 ; i++){
        for(let j = 0; j < arr.length - i - 1; j++){
            statistics.comparisons = (statistics.comparisons ?? 0) + 1;
            finalInstructionsArray.push({key: 'compare', value:[j,j+1], message: `Comparing ${arr[j].value} and ${arr[j+1].value}`});
            if(arr[j].value > arr[j+1].value){
                 [arr[j].value, arr[j + 1].value] = [arr[j + 1].value, arr[j].value];
                finalInstructionsArray.push({key: 'swap', value:[j,j+1], message: `Swapping ${arr[j].value} and ${arr[j+1].value}`, x:{a:arr[j].x, b: arr[j+1].x}});
                statistics.swaps = (statistics.swaps ?? 0) + 1;
            }
        }
        finalInstructionsArray.push({key: 'sorted', value:[arr.length - i - 1], message: `Sorted ${arr[arr.length - i - 1].value}`});
    }
        finalInstructionsArray.push({key: 'sorted', value:[0], message: `Sorted ${arr[0].value}`});
        const response: FinalSortingResponse = {
            instructions:finalInstructionsArray, statistics: statistics
        }

    return response
}


