import type { ArrayType, FinalSortingResponse, Instruction, Statistics } from "../utils/types";

//[12, 11, 13, 5, 6];
export function insertionSort(arr: ArrayType[]) {
     const finalInstructionsArray: Instruction[] = [];
    const statistics: Statistics = {comparisons: 0, shift: 0, insert: 0};

    for (let i = 1; i < arr.length; i++) {
        let key = arr[i].value;
        let j = i - 1;

        /* Move elements of arr[0..i-1], that are
           greater than key, to one position ahead
           of their current position */
        while (j >= 0 && arr[j].value > key) {
            statistics.comparisons = (statistics.comparisons || 0) + 1;
            finalInstructionsArray.push({key: 'compare', value:[j,i], message: `Comparing ${arr[j].value} and ${key}`, });
            arr[j + 1].value = arr[j].value;
            statistics.shift = (statistics.shift || 0) + 1;
            finalInstructionsArray.push({key: 'shift', value:[j,j+1], message: `Shifting ${arr[j].value} to ${arr[j+1].value}`, previousValue:arr[j].value, currentValue:arr[j+1].value, x:{a:arr[j].x, b:arr[j+1].x}});
            j = j - 1;
        }
        statistics.insert = (statistics.insert || 0) + 1;
        finalInstructionsArray.push({key: 'insert', value:[j+1], message: `Inserting ${key} to ${arr[j + 1].value}`, currentValue:key});
        arr[j + 1].value = key;
    }
    // console.log("sorted array>>>",arr)
    for (let i = 0; i < arr.length; i++){
        finalInstructionsArray.push({key: 'sorted', value:[i], message: `Sorted ${arr[i].value}`});
    }
    const response: FinalSortingResponse = {
                    instructions:finalInstructionsArray, statistics: statistics
                }
        
            return response
}