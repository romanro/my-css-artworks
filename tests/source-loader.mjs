import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

registerHooks({
    resolve(specifier, context, nextResolve) {
        const candidate = specifier.startsWith('@/')
            ? new URL('../src/' + specifier.slice(2), import.meta.url).href
            : specifier.startsWith('.') ? new URL(specifier, context.parentURL).href : null;
        if (candidate?.startsWith('file:') && existsSync(fileURLToPath(candidate + '.ts'))) {
            return nextResolve(candidate + '.ts', context);
        }
        return nextResolve(specifier, context);
    },
});
