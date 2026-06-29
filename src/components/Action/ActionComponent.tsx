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
    const [generateArrayform, setGenerateArrayform] = useState<ArrayGenerationForm>({ arraySize: '8' });
    const [visualizerform, setVisualizerform] = useState<VisualizerForm>({algorithm:'', speed:'4'});
    const currentInstructionsRef = useRef<number>(null);
    const idRef = useRef<number>(null);
    const resumeRef = useRef<any>(null);




       const actionMap = new Map<string, (instruction: Instruction) => void>([
        ['reset', reset],
        ['compare', (instruction) => compare(instruction as CompareInstruction)],
        ['swap', (instruction) => swap(instruction as SwapInstruction)],
        ['sorted', (instruction) => sorted(instruction as SortedInstruction)]
    ]);
    // Sequential animations using async/await
        const sleep = (ms:number) => new Promise<void>((resolve) => {
              console.log("3. Creating promise", resolve);
            resumeRef.current = resolve;
            idRef.current = setTimeout(() => {
                 console.log("4. Timeout resolved");
                resolve();
            }, ms);
        });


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

function pauseAnimation(){
     clearTimeout(idRef.current as number);
}

async function resumeAnimation(){
    if(resumeRef.current) {
        console.log("5. Resume clicked", resumeRef.current);
        resumeRef.current();
       console.log("6. After resolve()", resumeRef.current);
        resumeRef.current = null;
        console.log("7. After setting null", resumeRef.current);
    }
}

function resetAnimation(){
    
}

async function startAnimation(instructions:Instruction[]){ 
    if(instructions){
            for(let i = 0; i < instructions.length; i++){
                try {
                     currentInstructionsRef.current = i;
                     const func = actionMap.get(instructions[i].key);
                     func && func(instructions[i]);
                } catch (error) {}
                     console.log("1. Before await", resumeRef.current);
                    await sleep(Math.ceil(2000) / Number(visualizerform.speed));
                    console.log("2. After await", resumeRef.current);
            }
    }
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
                        <ButtonComponent label="Generate Random Array" onClick={generateRandomArray}/>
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
                            <ButtonComponent disabled={!visualizerform.algorithm.length} label="Start" onClick={startSorting}/>
                        </div>
                        <div className="flex flex-row justify-start p-6">
                            <ButtonComponent disabled={!visualizerform.algorithm.length} label="Pause" onClick={pauseAnimation}/>
                        </div><div className="flex flex-row justify-start p-6">
                            <ButtonComponent disabled={!visualizerform.algorithm.length} label="Resume" onClick={resumeAnimation}/>
                        </div><div className="flex flex-row justify-start p-6">
                            <ButtonComponent disabled={!visualizerform.algorithm.length} label="Reset" onClick={resetAnimation}/>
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