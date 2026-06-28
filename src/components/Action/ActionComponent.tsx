import { useEffect, useRef, useState, type ChangeEvent } from "react";
import ButtonComponent from "../Button/ButtonComponent";
import Dropdown from "../Dropdown/DropdownComponent";
import InputField from "../InputField/InputFieldComponent";
import TimeComplexityInfo from "../TimeComplexityInfo/TimeComplexityInfoComponent";
import VisualizationComponent from "../Visualization/VisualizationComponent";
import type { AlgorithmDropdownType, ArrayGenerationForm, ArrayType, CompareInstruction, Instruction, SortedInstruction, SwapInstruction, VisualizerForm } from "../../utils/types";
import { options } from "../../utils/constant";
import { bubbleSort } from "../../engine/algorithm/bubble-sort";
import { deepCloneCustom } from "../../utils/utils";


export const ActionComponent = () => {

    const [array, setArray] = useState<ArrayType[]>([]);
    const [generateArrayform, setGenerateArrayform] = useState<ArrayGenerationForm>({ arraySize: '5' });
    const [visualizerform, setVisualizerform] = useState<VisualizerForm>({algorithm:'', speed:'1'});
    const currentInstructionsRef = useRef<number>(null);
    const [pause, setPause] = useState(false);
       const actionMap = new Map<string, (instruction: Instruction) => void>([
        ['reset', reset],
        ['compare', (instruction) => compare(instruction as CompareInstruction)],
        ['swap', (instruction) => swap(instruction as SwapInstruction)],
        ['sorted', (instruction) => sorted(instruction as SortedInstruction)]
    ]);


    useEffect(() =>{
        generateRandomArray()
    },[])

function generateRandomArray(){
    const arr: ArrayType[] = [];
    const normalArr: number[] = [];
    const maxFloored = Math.floor(1000);
    for(let i = 0; i < Number(generateArrayform?.arraySize); i++){
        arr.push({value:Math.floor(Math.random() * (maxFloored - 1) + 1), currentState:'normal'})
        normalArr.push(Math.floor(Math.random() * (maxFloored - 1) + 1))
    }
    setArray(arr);
    // console.log(arr,"FSDSDS>>>",generateArrayform?.arraySize)
}

function handleAlgorithmChange(e:AlgorithmDropdownType){
    // console.log("e>>",e)
    setVisualizerform((prev) => ({...prev, algorithm:e.value}))
}

function handleSizeChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    // console.log('size>>',e);
    setGenerateArrayform((prev) => ({...prev, arraySize:e.target.value}))
}

function handleSpeedChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    // console.log('speed>>',e.target.value);
    setVisualizerform((prev) => ({...prev, speed:e.target.value}))
}

function startSorting(){
    // console.log("visualizerform>>>",visualizerform?.algorithm);
    let instructions: Instruction[] = []
    if(visualizerform?.algorithm === options[0].value){
        instructions = bubbleSort(deepCloneCustom([...array]))
        // console.log('instructions>>>>',instructions);
    
    }
    startAnimation(instructions)
}

function performSwap(instruction: SwapInstruction) {
    setArray((prev) => {
        const copyArray = deepCloneCustom(prev);
        [copyArray[instruction?.value?.[0] as number], copyArray[instruction?.value?.[1] as number]] = [copyArray[instruction?.value?.[1] as number], copyArray[instruction?.value?.[0] as number]];
        return copyArray
    })
}

function reset(){
    setArray((prev) => prev?.map((it) =>  ({...it, currentState:'normal'})))
}

function compare(instruction: CompareInstruction){
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'compare'}: it))
}

function swap(instruction: SwapInstruction){
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'swap'}: it))
    performSwap(instruction)
}

function sorted(instruction: SortedInstruction){
    const set = new Set(instruction?.value?.map((it) => it))
    setArray((prev) => prev?.map((it,index) => set.has(index) ? {...it, currentState:'sorted'}: it))
}
// Sequential animations using async/await
const sleep = (ms:number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
// to do  - if else condition will become for larger cases so thnk something else
async function startAnimation(instructions:Instruction[]){
 
    if(instructions){
            for(let i = 0; i < instructions.length; i++){
                try {
                     currentInstructionsRef.current = i;
                     const func = actionMap.get(instructions[i].key);
                     func && func(instructions[i]);
                } catch (error) {}
                    await sleep(Math.ceil(2000) / Number(visualizerform.speed));

            }
    }
}



function pauseAnimation(){
    setPause(true)
}

function resumeAnimation(){
    
}

function resetAnimation(){
    
}

  return (
    <div className='flex flex-col'>
            <div>
                <form>
                    <div className="flex flex-row justify-start p-6">
                        <label htmlFor="arraySize" className="mb-1 pr-2">Array Size</label>
                        <InputField onChange={handleSizeChange} value={generateArrayform?.arraySize} id={"arraySize"} type="number" name="arraySize" placeholder="Enter the size of array"/>
                    </div>
                    <div className="flex flex-row justify-start p-6">
                        <ButtonComponent label="Generate Array" onClick={generateRandomArray}/>
                    </div>
                </form>
            </div>
            <form>
                <div className="flex flex-row justify-start">
                        <div className="flex flex-row justify-start p-6">
                            <label htmlFor="algorithm" className="pr-2">Algorithm</label>
                            <Dropdown  handleOnChange={handleAlgorithmChange} name="algorithm"/>
                        </div>
                    
                        <div className="flex flex-row justify-start p-6">
                            <label htmlFor="Speed" className="mb-1 pr-2">Speed</label>
                            <InputField onChange={handleSpeedChange} value={visualizerform.speed} id={"Speed"} type="number" name="Speed" placeholder="Enter speed" step={visualizerform.speed}/>
                        </div>
                </div>
                <div className="flex flex-row justify-start">
                        <div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Start" onClick={startSorting}/>
                        </div>
                        <div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Pause" onClick={pauseAnimation}/>
                        </div><div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Resume" onClick={resumeAnimation}/>
                        </div><div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Reset" onClick={resetAnimation}/>
                        </div>
                </div>
            </form>
             <div className="flex flex-row justify-start mb-2">
                <VisualizationComponent key={array?.length} array={array || []}/>
            </div>
            <div className="flex flex-row justify-start mb-2 pt-6 pl-6">
                <TimeComplexityInfo />
            </div>
    </div>
  );
};

export default ActionComponent;