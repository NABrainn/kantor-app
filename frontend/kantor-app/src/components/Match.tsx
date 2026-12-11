import { ReactNode } from "react";

type MatchProps<T> = {
    when: boolean | T;
    children: ReactNode | ((item: T) => ReactNode);
};

export default function Match<T>(props: MatchProps<T>): ReactNode {
    return <>{Boolean(props.when) && props.children}</>;
}
