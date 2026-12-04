'use client';

import { useId, useInsertionEffect } from 'react';

// Runtime values belong to an isolated stylesheet rule, never an element style attribute.
// Callers provide internally calculated CSS custom properties only.
export function useCssVariables(variables: Record<string, string> | null): string {
    const id = useId();
    const className = `css-vars-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
    const declarations = Object.entries(variables ?? {}).map(([name, value]) => `${name}:${value}`).join(';');

    useInsertionEffect(() => {
        if (!declarations) return;
        const stylesheet = document.createElement('style');
        stylesheet.textContent = `.${className}{${declarations}}`;
        document.head.appendChild(stylesheet);
        return () => stylesheet.remove();
    }, [className, declarations]);

    return className;
}
