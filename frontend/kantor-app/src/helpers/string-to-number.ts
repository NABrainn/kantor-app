export const stringToNumber = (value?: string) => {
    if (!value) {
        return 0
    }
    return Number(value)
}
