import type { ArrayType, FinalSortingResponse, Instruction, Statistics } from "../utils/types";
// /[64, 25, 12, 22, 11];
export function selectionSort(arr: ArrayType[]) {
     const finalInstructionsArray: Instruction[] = [];
    const statistics: Statistics = {comparisons: 0, swaps: 0};
    let n:number = arr.length;
    for (let i = 0; i < n - 1; i++) {
    
        // Assume the current position holds
        // the minimum element
        let min_idx = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j].value < arr[min_idx].value) {
                finalInstructionsArray.push({key: 'compare', value:[min_idx,j], message: `Comparing ${arr[min_idx].value} and ${arr[j].value}`});
                statistics.comparisons = (statistics.comparisons ?? 0) + 1;
                min_idx = j;
                finalInstructionsArray.push({key: 'currentMinimum', value:[min_idx], message: `This is the current minimum value ${arr[min_idx].value}`});
                statistics.currentMinimum = (statistics.currentMinimum ?? 0) + 1;
            }
        }
     
          if (min_idx !== i) {
                [arr[i].value, arr[min_idx].value] = [arr[min_idx].value, arr[i].value];
                finalInstructionsArray.push({key: 'swap', value:[i,min_idx], message: `Swapping ${arr[i].value} and ${arr[min_idx].value}`,  x:{a:arr[i].x, b: arr[min_idx].x}});
                statistics.swaps = (statistics.swaps ?? 0) + 1;
            }
                finalInstructionsArray.push({key: 'sorted', value:[i], message: `Sorted ${arr[i].value}`})
            
    }
    finalInstructionsArray.push({key: 'sorted', value:[arr.length - 1], message: `Sorted ${arr[arr.length - 1].value}`})
    const response: FinalSortingResponse = {
                instructions:finalInstructionsArray, statistics: statistics
            }
    
        return response
}