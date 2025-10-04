interface InputProps {
  placeholder: string;
  ref?: any
}


export function Input({ref, placeholder}:InputProps) {
    return <div>
        <input placeholder={placeholder} type="text" ref={ref} className="px-4 py-2 border rounded-md m-2"></input>
    </div>    
}