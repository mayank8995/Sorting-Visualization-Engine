import { useEffect, useRef, useState, type ChangeEvent } from "react";
import ButtonComponent from "../Button/ButtonComponent";
import Dropdown from "../Dropdown/DropdownComponent";
import InputField from "../InputField/InputFieldComponent";
import VisualizationComponent from "../Visualization/VisualizationComponent";
import type { AlgorithmDropdownType, ArrayGenerationForm, ArrayType, CompareInstruction, CurrentMinimumInstruction, DivideInstruction, FinalSortingResponse, InsertInstruction, Instruction, MovingValue, ShiftInstruction, SortedInstruction, Statistics, SwapInstruction, VisualizerForm, WriteInstruction } from "../../utils/types";
import { BAR_WIDTH, options } from "../../utils/constant";
import { deepCloneCustom } from "../../utils/utils";
import { bubbleSort } from "../../algorithm/bubble-sort";
import { AnimationEngine } from "../../engine/animationEngine";
import VisualizationInfoComponent from "../Visualization/VisualizationInfoComponent";
import { selectionSort } from "../../algorithm/selection-sort";
import { insertionSort } from "../../algorithm/insertion-sort";
import { mergeSort } from "../../algorithm/merge-sort";


export const ActionComponent = () => {

    const [array, setArray] = useState<ArrayType[]>([]);
    const [generateArrayform, setGenerateArrayform] = useState<ArrayGenerationForm>({ arraySize: '5' });
    const [visualizerform, setVisualizerform] = useState<VisualizerForm>({algorithm:'bubble', speed:'2'});
    const engineRef = useRef<AnimationEngine | null>(null);
    const [movingValue, setMovingValue] = useState<MovingValue>({startx:0,x:0, endx:0, value:0, visible: false})
    const [statistics, setStatistics] = useState<Statistics>({
    comparisons: 0,
    swaps: 0,
    message:"",
    speed: `${visualizerform?.speed}x`,
    progress: "0%",
    total: 0,
    insert:0,
    shift:0,
    divide:0,
    write:0,
    currentMinimum:0,
    copy:0,
    algorithm: visualizerform?.algorithm
});

       const containerRef = useRef<HTMLDivElement>(null);
    //    const currentInstructionRef  = useRef<any>(null);
       const animationContextRef  = useRef<any>(null);
       const duration = getAnimationDuration(Number(visualizerform.speed));


       const actionMap = new Map<string, (instruction: Instruction) => Promise<void>>([
        ['reset', reset],
        ['compare', (instruction) => compare(instruction as CompareInstruction)],
        ['swap', (instruction) => swap(instruction as SwapInstruction)],
        ['sorted', (instruction) => sorted(instruction as SortedInstruction)],
        ['insert', (instruction) => insert(instruction as InsertInstruction)],
        ['shift', (instruction) => shift(instruction as ShiftInstruction)],
        ['divide', (instruction) => divide(instruction as DivideInstruction)],
        ['write', (instruction) => write(instruction as WriteInstruction)],
        ['currentMinimum', (instruction) => currentMinimum(instruction as CurrentMinimumInstruction)]


    ]);

    useEffect(() =>{
        generateRandomArray();
        engineRef.current = new AnimationEngine(executeInstruction);
    },[])

function generateRandomArray(){
    const arr: ArrayType[] = [];
    const  containerWidth = containerRef.current?.clientWidth;
    const size = Number(generateArrayform?.arraySize);
    const maxFloored = Math.floor(200 / size) * size;
    const barWidth = ((BAR_WIDTH * 10)/size);
    const totalBarsWidth = size * (barWidth + 16);
    const offset = ((containerWidth || 0) - totalBarsWidth) / 2;
    for(let i = 0; i < size; i++){
        arr.push({id:i,x: offset + (Number(barWidth + 16) * i),value:Math.floor(Math.random() * (maxFloored - 1) + 1), currentState:'normal',zIndex:1, display:true})
    }
    setArray(arr);
}

function handleAlgorithmChange(e:AlgorithmDropdownType){
    setVisualizerform((prev) => ({...prev, algorithm:e.value}))
    setStatistics((prev) => ({...prev, algorithm: e.value }))
    resetAnimation();
}

function handleSizeChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    setGenerateArrayform((prev) => ({...prev, arraySize:e.target.value}))
}

function handleSpeedChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    setVisualizerform((prev) => ({...prev, speed:e.target.value}))
    engineRef?.current?.setSpeed(Number(e.target.value))
}

// function handleOnBlurSpeed(e:ChangeEvent<HTMLInputElement, HTMLInputElement>){
//     if(Number(e.target.value) < 2) setVisualizerform((prev) => ({...prev, speed:"2"}))
//     else{
// setStatistics((prev) => ({...prev,speed:`${e.target.value}x`}));
//     engineRef?.current?.setSpeed(Number(e.target.value))
//         }
// }

function handleOnBlurArraySize(e:ChangeEvent<HTMLInputElement, HTMLInputElement>){
    if(Number(e.target.value) < 5) setGenerateArrayform((prev) => ({...prev, arraySize:"5"}))
    else if(Number(e.target.value) > 40) setGenerateArrayform((prev) => ({...prev, arraySize:"40"}))
}

function startSorting(){

    let response: FinalSortingResponse = {} as FinalSortingResponse;
    if(visualizerform?.algorithm === options[0].value){
        response = bubbleSort(deepCloneCustom([...array]))
    }else if(visualizerform?.algorithm === options[1].value){
        response = selectionSort(deepCloneCustom([...array]))
    }else if(visualizerform?.algorithm === options[2].value){
        response = insertionSort(deepCloneCustom([...array]))
    }
    else if(visualizerform?.algorithm === options[3].value){
         const finalInstructionsArray: Instruction[] = [];
         const statistics: Statistics = {comparisons: 0, shift: 0, insert: 0};
        response = {
                instructions:finalInstructionsArray, statistics: statistics
            }
           mergeSort(deepCloneCustom([...array]),0, array.length - 1,response)
        }
       response.instructions.push({
            key: "sorted",
            value: deepCloneCustom([...array]).map((_:any, index:any) => index),
            message: "Array Sorted"
        });
    engineRef.current?.loadInstructions(response.instructions);
    engineRef.current?.setSpeed(Number(visualizerform.speed));
    engineRef.current?.start();
}
function performSwap(instruction: SwapInstruction) {
    setArray((prev) => {
        const copyArray: ArrayType[] = deepCloneCustom(prev);
        [copyArray[instruction?.value?.[0] as number], copyArray[instruction?.value?.[1] as number]] = [copyArray[instruction?.value?.[1] as number], copyArray[instruction?.value?.[0] as number]];
        return copyArray
    })
     
}

function performInsert(instruction: InsertInstruction) {
    setArray((prev) => deepCloneCustom(prev).map((item:ArrayType,index: number) => index === instruction?.value?.[0] ? ({...item, value: instruction?.currentValue}) : item))
}

function performShift(instruction: ShiftInstruction) {
    setArray((prev) => {
        const copyArray: ArrayType[] = deepCloneCustom(prev);
        copyArray[instruction?.value?.[1] as number].value = copyArray[instruction?.value?.[0] as number].value
        return copyArray
    })
}

function performWrite(instruction: WriteInstruction) {
        setArray((prev) => deepCloneCustom(prev).map((item:ArrayType,index: number) => index === instruction?.value?.[1] ? ({...item, value: instruction?.value?.[0]}) : item))
}
function reset(): Promise<void>{
    setArray((prev) => prev?.map((it) =>  ({...it, currentState:'normal'})));
    return Promise.resolve();
}



function swap(instruction: SwapInstruction): Promise<void> {
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => {
        return prev?.map((it,index) => {
            if(set.has(index) && (index === instruction?.value?.[0])){
                const xDistance = instruction?.x?.b as number;
                return {
                    ...it,
                    currentState: 'swap',
                    x: xDistance,
                }
            }else if(set.has(index) && (index === instruction?.value?.[1])){
                const xDistance = instruction?.x?.a as number;
                return {
                    ...it,
                    currentState: 'swap',
                    x: xDistance
                }
            }
            return it;
        })
    })
    return new Promise(resolve => {
    animationContextRef.current = {
        instruction,
        resolve,
        type: 'swap'
    };

})
        // performSwap(instruction);
    // return Promise.resolve();

}

function sorted(instruction: SortedInstruction): Promise<void> {
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'sorted'}: it))
    return Promise.resolve();
}

function insert(instruction: InsertInstruction): Promise<void> {
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'insert'}: it))
    performInsert(instruction)
    return Promise.resolve();
}
function shift(instruction: ShiftInstruction): Promise<void> {
    
    setMovingValue((prevData) => ({...prevData, x: Number(instruction?.x?.a), value:instruction.previousValue as number, visible: true}));
    setArray((prev) => prev?.map((it,index) => (index === instruction?.value?.[0])  ? {...it, display: false}: it))
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            setMovingValue(prev => ({
                ...prev,
                x: Number(instruction?.x?.b)
            }));
        });
    });
      return new Promise(resolve => {

    animationContextRef.current = {
        instruction,
        resolve,
        type: 'shift'
    };

})
}
function compare(instruction: CompareInstruction):Promise<void>{
    return new Promise(resolve => {
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'compare'}: it))
    setTimeout(resolve, getAnimationDuration(Number(visualizerform.speed)));
});
}
function divide(instruction: DivideInstruction): Promise<void> {
    return new Promise(resolve => {
        setArray((prev) => {
            return prev.map((it, index) => {
                if((index >= Number(instruction?.value?.[0]) && index <= Number(instruction?.value?.[3]))){
                    return {...it, currentState:'divide'}
                }
                return it;
            })
        })
        setTimeout(resolve, getAnimationDuration(Number(visualizerform.speed)));
    });
}

function currentMinimum(instruction: CurrentMinimumInstruction): Promise<void> {
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'currentMinimum'}: it))
    return Promise.resolve();
}

function write(instruction: WriteInstruction): Promise<void> {
    setArray((prev) => deepCloneCustom(prev).map((item:ArrayType,index: number) => index === instruction?.value?.[1] ? ({...item, currentState:'write'}) : item))
        return new Promise(resolve => {
            performWrite(instruction)
            setTimeout(resolve, getAnimationDuration(Number(visualizerform.speed)));
            });
}
async function executeInstruction(instruction: Instruction): Promise<void> {

    const func = actionMap.get(instruction.key);
    if(instruction.key === 'compare'){
        setStatistics((prev) => ({...prev,comparisons:(prev?.comparisons as number) + 1}));
    }else if(instruction.key === 'swap'){
        setStatistics((prev) => ({...prev,swaps:(prev?.swaps as number) + 1}));
        
    }else if(instruction.key === 'insert'){
        setStatistics((prev) => ({...prev,insert:(prev?.insert as number) + 1}));
    }else if(instruction.key === 'shift'){
        setStatistics((prev) => ({...prev,shift:(prev?.shift as number) + 1}));
    }else if(instruction.key === 'divide'){
         setStatistics((prev) => ({...prev,divide:(prev?.divide as number) + 1}));
    }else if(instruction.key === 'write'){
        setStatistics((prev) => ({...prev,write:(prev?.write as number) + 1}));
    }else if(instruction.key === 'currentMinimum'){
        setStatistics((prev) => ({...prev,currentMinimum:(prev?.currentMinimum as number) + 1}));
    }
    setStatistics((prev) => ({...prev,message:(instruction.message || ""), progress:engineRef.current?.getProgess().percentage+"%", total:engineRef.current?.getProgess().total}));
    setArray((prev) => prev?.map((it) => (it.currentState !== 'sorted') ? {...it, currentState:'normal'}: it))
    if (func) {
        await func(instruction);
    }   
}

function pauseAnimation(){
    engineRef.current?.pause();
}

async function resumeAnimation(){
    engineRef.current?.resume();
}

function resetAnimation(){
    engineRef.current?.reset();
    setStatistics((prev) =>( {
        ...prev,
        comparisons: 0,
        swaps: 0,
        message:"",
        speed: `${visualizerform?.speed}x`,
        progress: "0%",
        total: 0,
        insert:0,
        shift:0,
        divide:0,
        write:0,
        currentMinimum:0,
        copy:0,
})
    )
    animationContextRef.current = null;
    generateRandomArray(); // or reset to original array created before sorting
}

function handleFloatingAnimationEnd(e:TransitionEvent){
    const instruction = animationContextRef.current?.instruction;
    if (!instruction) return;
if(e.propertyName === 'transform'){
    if(instruction.key === 'shift'){
        const set = new Set(instruction!?.value?.map((it:any) => it))
            setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'shift', display:true}: it))
            performShift(instruction!);
            setMovingValue(prev => ({
            ...prev,
            visible: false
        }));
    }

        animationContextRef?.current?.resolve();
        animationContextRef.current = null;
}
}


function handleSwapAnimationEnd(e:TransitionEvent){
    const instruction = animationContextRef.current?.instruction;
    if (!instruction) return;
    if(e.propertyName === 'transform'){

        if(instruction.key === 'swap') performSwap(instruction!);
            
        animationContextRef?.current?.resolve();    
        animationContextRef.current = null;
    }
}

function getAnimationDuration(speed: number){
    return Math.max(120, 1200 / speed);
}

  return (
    <div className='flex flex-col items-center'>
        <VisualizationComponent ref={containerRef} handleFloatingAnimationEnd={handleFloatingAnimationEnd} handleSwapAnimationEnd={handleSwapAnimationEnd} key={array?.length} array={array || []} movingValue={movingValue} duration={duration}/>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 p-4 pt-0">
            
            <div>
                <form>
                    <div className="flex-1 flex flex-col justify-evenly  p-6">
                        <label htmlFor="arraySize" className="mb-1 pr-2">Array Size</label>
                        <InputField max={40} onBlur={handleOnBlurArraySize} onChange={handleSizeChange} value={generateArrayform?.arraySize} id={"arraySize"} type="number" name="arraySize" placeholder="Enter the size of array"/>
                        {/* <span>{generateArrayform.arraySize}</span> */}
                    <div className="flex p-6 pl-0">
                        <ButtonComponent disabled={(engineRef.current?.getState() === 'running' || engineRef.current?.getState() === 'paused')} label="Generate Random Array" onClick={generateRandomArray}/>
                    </div>
                    </div>
                </form>
            </div>
            <div>
                <form>
                    <div className="flex-1 flex flex-col justify-evenly ">
                            <div className="flex flex-row items-center justify-start p-6 pb-0">
                                <label htmlFor="algorithm" className="pr-2">Algorithm</label>
                                <Dropdown  handleOnChange={handleAlgorithmChange} name="algorithm"/>
                            </div>
                        
                            <div className="flex flex-row items-center justify-start p-6">
                                <label htmlFor="Speed" className="mb-1 pr-2">Speed</label>
                                <InputField className={'rounded-none border-0'} min={"2"}  onChange={handleSpeedChange} value={visualizerform.speed} id={"Speed"} type="range" name="Speed" placeholder="Enter speed" />
                                <span className="pl-2">{`${visualizerform.speed}x`}</span>
                            </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-4">
                            {/* <div className="flex"> */}
                                <ButtonComponent disabled={!visualizerform.algorithm.length || (engineRef.current?.getState() === 'running' || engineRef.current?.getState() === 'paused')} label="Start" onClick={startSorting}/>
                            {/* </div> */}
                            {/* <div className="flex"> */}
                                <ButtonComponent disabled={!visualizerform.algorithm.length} label="Pause" onClick={pauseAnimation}/>
                            {/* </div> */}
                            {/* <div className="flex"> */}
                                <ButtonComponent disabled={!visualizerform.algorithm.length} label="Resume" onClick={resumeAnimation}/>
                            {/* </div> */}
                            {/* <div className="flex"> */}
                                <ButtonComponent disabled={!visualizerform.algorithm.length} label="Reset" onClick={resetAnimation}/>
                            {/* </div> */}
                    </div>
                </form>
            </div>
            <div className="flex-1 flex flex-col justify-evenly  p-4">
                    <VisualizationInfoComponent {...statistics} />
            </div>
            {/* <div className="flex flex-row justify-start p-4">
                <TimeComplexityInfo metadata={algorithmMetadata[visualizerform.algorithm as keyof typeof algorithmMetadata]}/>
            </div> */}
        </div>
    </div>
  );
};

export default ActionComponent;