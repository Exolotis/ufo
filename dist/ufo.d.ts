export type UfoOptions = {
    boredAfter?: number;
    secret?: string;
};
export declare function startUfo(options?: UfoOptions): () => void;
