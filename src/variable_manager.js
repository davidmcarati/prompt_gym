class VariableManager {
    constructor(listEl, countEl) {
        this.listEl = listEl;
        this.countEl = countEl;
        this.currentVars = [];
        this.values = {};
    }

    update(variables) {
        if (!PromptParser.hasChanged(this.currentVars, variables)) return;

        this._pruneStaleValues(variables);
        this.currentVars = variables;
        this._render();
    }

    getValues() {
        return { ...this.values };
    }

    _pruneStaleValues(variables) {
        const active = new Set(variables);
        for (const key of Object.keys(this.values)) {
            if (!active.has(key)) delete this.values[key];
        }
    }

    _render() {
        this.listEl.innerHTML = '';

        if (this.currentVars.length === 0) {
            this._renderEmpty();
            return;
        }

        const suffix = this.currentVars.length === 1 ? '' : 's';
        this.countEl.textContent = `${this.currentVars.length} variable${suffix}`;

        for (const name of this.currentVars) {
            this.listEl.appendChild(this._buildField(name));
        }
    }

    _renderEmpty() {
        const empty = document.createElement('div');
        empty.className = 'variables-empty';
        empty.textContent = 'No variables detected yet. Use {name} syntax in your prompt.';
        this.listEl.appendChild(empty);
        this.countEl.textContent = '0 detected';
    }

    _buildField(name) {
        const field = document.createElement('div');
        field.className = 'variable-field';

        const label = document.createElement('div');
        label.className = 'variable-label';
        label.textContent = `{${name}}`;

        const input = document.createElement('textarea');
        input.className = 'variable-input';
        input.placeholder = `Enter value for ${name}...`;
        input.dataset.variable = name;
        input.rows = 3;

        if (this.values[name]) {
            input.value = this.values[name];
        }

        input.addEventListener('input', () => {
            this.values[name] = input.value;
        });

        field.appendChild(label);
        field.appendChild(input);
        return field;
    }
}
