import { TextInput } from "react-native"

type TextFieldProps = {
    value: string | undefined
    onChange: () => void
}

export default function TextField({ onChange, value }: TextFieldProps) {
    return (
        <TextInput
            value={value}
            onChange={(event) => onChange()}
        />
    )
}
