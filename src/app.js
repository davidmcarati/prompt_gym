class App {
    constructor() {
        this.editor = document.getElementById('prompt-editor');
        this.expectedEditor = document.getElementById('expected-result');
        this.runBtn = document.getElementById('btn-run');
        this.outputWrap = document.getElementById('output-wrap');

        this.variableManager = new VariableManager(
            document.getElementById('variables-list'),
            document.getElementById('variable-count')
        );

        this._bindEvents();
    }

    _bindEvents() {
        this.editor.addEventListener('input', () => this._onEditorInput());
    }

    _onEditorInput() {
        const variables = PromptParser.parse(this.editor.value);
        this.variableManager.update(variables);
    }

    getPromptText() {
        return this.editor.value;
    }

    getExpectedResult() {
        return this.expectedEditor.value;
    }

    getVariableValues() {
        return this.variableManager.getValues();
    }
}

const app = new App();
