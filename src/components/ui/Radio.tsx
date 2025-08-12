import type { InputHTMLAttributes } from 'react'

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string
}

export function Radio({ label, className = '', ...props }: RadioProps) {
    return (
        <label className={`flex items-center cursor-pointer ${className}`}>
            <input type="radio" className="mr-2 text-blue-600" {...props} />
            <span className="text-gray-700">{label}</span>
        </label>
    )
}

export default Radio


