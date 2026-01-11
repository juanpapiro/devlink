import type { InputHTMLAttributes } from "react";
import './input.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    isSecurity?: boolean
}

export function Input(props: InputProps) {
    return (
        <input
            className={`border-0 h-12 rounded-md outline-none px-2 mb-3 bg-white ${props.isSecurity && 'mascarado'}`}
            {...props}
        />
    )
}