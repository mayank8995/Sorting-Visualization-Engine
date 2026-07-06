import type { ArrayType, FinalSortingResponse } from "../utils/types";

// [38, 27, 43, 10]

function merge(arr: ArrayType[], left: number, mid: number, right: number,res: FinalSortingResponse) {

    const n1 = mid - left + 1;
    const n2 = right - mid;
    // Create temp arrays
    const L = new Array(n1);
    const R = new Array(n2);

    // Copy data to temp arrays L[] and R[]
    
    for (let i = 0; i < n1; i++) {
        // res.instructions.push({key: 'copy', value:[left + i, i], message: `Copying from ${arr[left + i].value} from index ${left + i} to temp left array  at index ${i}`});
        // res.statistics.copy = (res.statistics.copy || 0) + 1;
        L[i] = arr[left + i];
    }
    for (let j = 0; j < n2; j++){
        if(arr[mid + 1 + j] !== undefined) {
        //    res.instructions.push({key: 'copy', value:[mid + 1 + j,j], message: `Copying from ${arr[mid + 1 + j].value} from index ${mid + 1 + j} to temp right array  at index ${j}`});
        //    res.statistics.copy = (res.statistics.copy || 0) + 1;
            R[j] = arr[mid + 1 + j];
        }
    }

    let i = 0, j = 0;
    let k = left;
    // Merge the temp arrays back into arr[left..right]
    while (i < n1 && j < n2) {
        res.instructions.push({key: 'compare', value:[left + i, mid + 1 + j], message: `Comparing ${L[i].value} to ${R[j].value}`});
        res.statistics.comparisons = (res.statistics.comparisons || 0) + 1;
        if(L[i]?.value <= R[j]?.value) {
            arr[k] = L[i];
              res.instructions.push({key: 'write', value:[L[i].value,k], message: `Writing ${L[i].value} `});
              res.statistics.write = (res.statistics.write || 0) + 1;
            i++;
        } else {
            arr[k] = R[j];
            res.instructions.push({key: 'write', value:[R[j].value,k], message: `Writing ${R[j].value} `});
            res.statistics.write = (res.statistics.write || 0) + 1;
            j++;
        }
        k++;
    }

    // Copy the remaining elements of L[], if there are any
    while (i < n1) {
        arr[k] = L[i];
        res.instructions.push({key: 'write', value:[L[i].value,k], message: `Writing ${L[i].value} `});
              res.statistics.write = (res.statistics.write || 0) + 1;
        i++;
        k++;
    }

    // Copy the remaining elements of R[], if there are any
    while (j < n2) {
        arr[k] = R[j];
          res.instructions.push({key: 'write', value:[R[j].value,k], message: `Writing ${R[j].value} `});
            res.statistics.write = (res.statistics.write || 0) + 1;
        j++;
        k++;
    }
}

export function mergeSort(arr: ArrayType[], left: number, right: number, res: FinalSortingResponse) {
    if (left >= right) return;

    const mid = Math.floor(left + (right - left) / 2);
   res.instructions.push({key: 'divide', value:[left,mid, mid+1, right], message: `Dividing range [${left}, ${mid}] and [${mid + 1}, ${right}]`});
   res.statistics.divide = (res.statistics.divide || 0) + 1;

    mergeSort(arr, left, mid,res);
    mergeSort(arr, mid + 1, right,res);
    merge(arr, left, mid, right,res);
}


