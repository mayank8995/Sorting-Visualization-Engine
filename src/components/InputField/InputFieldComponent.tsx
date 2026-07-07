import type { ChangeEvent } from "react";
import type { InputFieldType } from "../../utils/types";

export const InputField = ({type,placeholder,name,value, id,onChange,step,min, required,onBlur,max,className,disabled}:InputFieldType) => {
  function handleOnChange(e:ChangeEvent<HTMLInputElement, HTMLInputElement>){
      onChange && onChange(e)
  }
  return (
    <div className='flex flex-col justify-evenly'>
      <input min={min || "5"}
      max={max || "10"}
        step={step || "1"} onChange={handleOnChange} type={type} name={name} value={value} placeholder={placeholder}  
       className={`${!className ? 'w-full py-3 sm:py-2 px-3 rounded-lg border border-gray-300 text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-[#534ab7]/40 focus:border-[#534ab7]': type==='range' ? 'cursor-pointer w-full h-2 rounded-full accent-[#534ab7] [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 sm:[&::-webkit-slider-thumb]:w-4 sm:[&::-webkit-slider-thumb]:h-4':className}`}
           id={id}
           required={required}
           onBlur={onBlur}
           disabled={disabled}
      />
    </div>
  );
};

export default InputField;