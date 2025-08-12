import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    fullWidth?: boolean
}

const variantToClass: Record<ButtonVariant, string> = {
    primary:
        'bg-blue-600 text-white hover:bg-blue-700 disabled:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
        'bg-gray-600 text-white hover:bg-gray-700 disabled:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed',
    success:
        'bg-green-600 text-white hover:bg-green-700 disabled:hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
        'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50',
}

export function Button({ variant = 'primary', fullWidth, className = '', ...props }: ButtonProps) {
    const widthClass = fullWidth ? 'w-full' : ''
    const base = 'py-3 px-6 font-semibold rounded-lg transition-all '
    return (
        <button className={`${base}${variantToClass[variant]} ${widthClass} ${className}`} {...props} />
    )
}

export default Button


