import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
    { label, className = '', ...props },
    ref
) {
    return (
        <div>
            {label && <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>}
            <input
                ref={ref}
                className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
                {...props}
            />
        </div>
    )
})

export default Input


