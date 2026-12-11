export const filled = (length: number | undefined) => {
    if (length === undefined) {
        return false
    }
    if (length > 0) {
        return true
    }
    return false
}
