import type { ChangeEvent } from "react";
import type { InputFieldType } from "../../utils/types";

export const InputField = ({type,placeholder,name,value, id,onChange,step,min, required,onBlur,max,className}:InputFieldType) => {
  function handleOnChange(e:ChangeEvent<HTMLInputElement, HTMLInputElement>){
      onChange && onChange(e)
  }
  return (
    <div className='flex flex-col justify-evenly'>
      <input min={min || "5"}
      max={max || "10"}
        step={step || "1"} onChange={handleOnChange} type={type} name={name} value={value} placeholder={placeholder}  
       className={`${!className ? 'w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500': className}`}
           id={id}
           required={required}
           onBlur={onBlur}
      />
    </div>
  );
};

export default InputField;