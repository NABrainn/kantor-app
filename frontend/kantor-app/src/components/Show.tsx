import { ReactNode } from "react"

type ShowProps = {
    when: boolean | null | undefined,
    fallback?: () => ReactNode,
    children: ReactNode
}

export default function Show({ when, fallback, children }: ShowProps) {
    return Boolean(when)
        ? children
        : fallback?.()

}
