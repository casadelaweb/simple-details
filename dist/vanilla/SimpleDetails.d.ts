import { iElementData, iOptions, iSelectors } from './types/index.d';
export declare class SimpleDetails {
    private static readonly optionsDefault;
    elements: iElementData[];
    options: iOptions;
    selectors: iSelectors;
    private readonly onClick;
    private readonly onResize;
    constructor(optionsCustom?: Partial<iOptions>);
    init(): void;
    updateElements(): void;
    openAll(): void;
    collapseAll(): void;
    destroy(): void;
    private getActiveOptions;
    private checkDisabledState;
    private handleClick;
    private handleResize;
    private updateListeners;
}
//# sourceMappingURL=SimpleDetails.d.ts.map