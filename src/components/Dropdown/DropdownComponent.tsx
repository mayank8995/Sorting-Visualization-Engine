import Select from "react-select";
import { options } from "../../utils/constant";
import type { DropdownProps } from "../../utils/types";


export const Dropdown = ({name, handleOnChange}: DropdownProps) => {
  return (
      <Select className={'cursor-pointer w-full py-2.5 px-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#534ab7]/40 focus:border-[#534ab7]'} onChange={handleOnChange} id={name} name={name} options={options} defaultValue={options[0]}/>
  );
};

export default Dropdown;