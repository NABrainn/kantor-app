import { ReactNode } from "react"

type ForProps<T> = {
    items: T[]
    render: (item: T, id: number) => ReactNode
    empty?: () => ReactNode
}

export default function For<T>({ items, render, empty }: ForProps<T>) {
    if (!items.length && empty) {
        return empty()
    }
    return items.map((element, id) => render(element, id))
}
