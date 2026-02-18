class PromptParser {
    static PATTERN = /\{(\w+)\}/g;

    static parse(text) {
        const seen = new Set();
        const variables = [];
        let match;

        while ((match = PromptParser.PATTERN.exec(text)) !== null) {
            const name = match[1];
            if (seen.has(name)) continue;
            seen.add(name);
            variables.push(name);
        }

        PromptParser.PATTERN.lastIndex = 0;
        return variables;
    }

    static hasChanged(prev, next) {
        if (prev.length !== next.length) return true;
        return next.some((v, i) => v !== prev[i]);
    }
}
