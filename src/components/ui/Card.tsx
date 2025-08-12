import type { HTMLAttributes, PropsWithChildren } from 'react'

type DivProps = HTMLAttributes<HTMLDivElement>
interface CardProps extends PropsWithChildren, DivProps { }

export function Card({ children, className = '', ...props }: CardProps) {
    return (
        <div className={`border border-gray-200 rounded-xl p-6 ${className}`} {...props}>
            {children}
        </div>
    )
}

export default Card


