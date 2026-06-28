import { useEffect, useState, type ChangeEvent, type ChangeEventHandler } from "react";
import ButtonComponent from "../Button/ButtonComponent";
import Dropdown from "../Dropdown/DropdownComponent";
import InputField from "../InputField/InputFieldComponent";
import TimeComplexityInfo from "../TimeComplexityInfo/TimeComplexityInfoComponent";
import VisualizationComponent from "../Visualization/VisualizationComponent";
import type { AlgorithmDropdownType, ArrayGenerationForm, ArrayType, VisualizerForm } from "../../utils/types";

export const ActionComponent = () => {

    const [array, setArray] = useState<ArrayType[]>();
    const [generateArrayform, setGenerateArrayform] = useState<ArrayGenerationForm>({ arraySize: '5' });
    const [visualizerform, setVisualizerform] = useState<VisualizerForm>({algorithm:'', speed:'1'});

    useEffect(() =>{
        generateRandomArray()
    },[])

function generateRandomArray(){
    const arr: ArrayType[] = [];
    const maxFloored = Math.floor(100);
    for(let i = 0; i < Number(generateArrayform?.arraySize); i++){
        arr.push({value:Math.floor(Math.random() * (maxFloored - 1) + 1)})
    }
    setArray(arr)
    console.log("FSDSDS>>>",generateArrayform?.arraySize)
}

function handleAlgorithmChange(e:AlgorithmDropdownType){
    console.log("e>>",e)
    setVisualizerform((prev) => ({...prev, algorithm:e.value}))
}

function handleSizeChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    console.log('size>>',e);
    setGenerateArrayform((prev) => ({...prev, arraySize:e.target.value}))
}

function handleSpeedChange(e: ChangeEvent<HTMLInputElement, HTMLInputElement>){
    console.log('speed>>',e);
    setVisualizerform((prev) => ({...prev, speed:e.target.value}))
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
                            <InputField onChange={handleSpeedChange} value={visualizerform.speed} id={"Speed"} type="number" name="Speed" placeholder="Enter speed"/>
                        </div>
                </div>
                <div className="flex flex-row justify-start">
                        <div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Start" onClick={() => {}}/>
                        </div>
                        <div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Pause" onClick={() => {}}/>
                        </div><div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Resume" onClick={() => {}}/>
                        </div><div className="flex flex-row justify-start p-6">
                            <ButtonComponent label="Reset" onClick={() => {}}/>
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