import type { ButtonProps } from "../../utils/types";

export const ButtonComponent = ({label, onClick}:ButtonProps) => {
  return (
    <div className='flex flex-col justify-evenly'>
      <button type="button" className="px-6 py-2.5
                        bg-linear-to-r from-indigo-600 to-violet-600
                        text-white font-semibold text-sm
                        rounded-xl
                        shadow-lg shadow-indigo-500/30
                        hover:shadow-xl hover:shadow-indigo-500/40
                        hover:from-indigo-700 hover:to-violet-700
                        transition-all duration-200
                        cursor-pointer"
                        onClick={onClick}
                        id={label}
                        >
                        <label htmlFor={label}>{label}</label>
                        </button>
    </div>
  );
};

export default ButtonComponent;