import Select from "react-select";
import { options } from "../../utils/constant";
import type { DropdownProps } from "../../utils/types";


export const Dropdown = ({name, handleOnChange}: DropdownProps) => {
  return (
    <div className='flex flex-col justify-evenly'>
      <Select onChange={handleOnChange} id={name} name={name} options={options} defaultValue={options[0]}/>
    </div>
  );
};

export default Dropdown;