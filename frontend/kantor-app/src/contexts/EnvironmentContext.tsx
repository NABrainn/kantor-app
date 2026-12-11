import { createContext, useContext } from "react";

export const EnvironmentContext = createContext<'mock' | 'api'>('mock')

export default function useEnv() {
    const env = useContext(EnvironmentContext)
    if (!env) {
        throw new Error('EnvironmentContext used outside of context boundaries')
    }
    return env
}
