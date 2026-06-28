import type { ArrayType, Instruction } from "../../utils/types";

// [64, 34, 25, 12, 22, 11, 90]
//[699, 619, 606, 282]
export function bubbleSort(arr:ArrayType[]){
    const finalInstructionsArray: Instruction[] = [];
    for(let i=0; i < arr.length - 1 ; i++){
        for(let j = 0; j < arr.length - i - 1; j++){
            finalInstructionsArray.push({key: 'compare', value:[j,j+1]});
            if(arr[j].value > arr[j+1].value){
                 [arr[j].value, arr[j + 1].value] = [arr[j + 1].value, arr[j].value];
                finalInstructionsArray.push({key: 'swap', value:[j,j+1]});
            }
        }
        finalInstructionsArray.push({key: 'sorted', value:[arr.length - i - 1]});
    }
    finalInstructionsArray.push({key: 'sorted', value:[0]});
    // console.log("afsdfsdfsdf sorte>>>",arr)
    return finalInstructionsArray
}

// function bubbleSortAscending(arr) {
//     let n = arr.length;
//     let swapped;
    
//     // Outer loop for each pass through the array
//     for (let i = 0; i < n - 1; i++) {
//         swapped = false;
        
//         // Inner loop compares adjacent elements
//         // (n - 1 - i) avoids checking already sorted elements at the end
//         for (let j = 0; j < n - 1 - i; j++) {
//             if (arr[j] > arr[j + 1]) {
//                 // Swap elements using ES6 destructuring assignment
//                 [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
//                 swapped = true;
//             }
//         }
        
//         // Optimization: If no elements were swapped, array is already sorted
//         if (!swapped) break;
//     }
//     return arr;
// }

