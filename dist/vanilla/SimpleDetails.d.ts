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
    private expand;
    private checkDisabledState;
    private openInstant;
    private handleClick;
    private handleResize;
    private onAnimationFinish;
    private open;
    private shrink;
    private updateListeners;
}
//# sourceMappingURL=SimpleDetails.d.ts.map