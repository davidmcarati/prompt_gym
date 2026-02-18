class App {
    constructor() {
        this.editor = document.getElementById('prompt-editor');
        this.expectedEditor = document.getElementById('expected-result');
        this.runBtn = document.getElementById('btn-run');
        this.outputWrap = document.getElementById('output-wrap');

        this.targetProvider = document.getElementById('target-provider');
        this.targetModel = document.getElementById('target-model');
        this.targetModelList = document.getElementById('target-model-list');

        this.trainerProvider = document.getElementById('trainer-provider');
        this.trainerModel = document.getElementById('trainer-model');
        this.trainerModelList = document.getElementById('trainer-model-list');

        this.variableManager = new VariableManager(
            document.getElementById('variables-list'),
            document.getElementById('variable-count')
        );

        this._bindEvents();
        this._syncModelSuggestions('target');
        this._syncModelSuggestions('trainer');
    }

    _bindEvents() {
        this.editor.addEventListener('input', () => this._onEditorInput());
        this.targetProvider.addEventListener('change', () => this._syncModelSuggestions('target'));
        this.trainerProvider.addEventListener('change', () => this._syncModelSuggestions('trainer'));
    }

    _syncModelSuggestions(role) {
        const providerEl = role === 'target' ? this.targetProvider : this.trainerProvider;
        const modelInput = role === 'target' ? this.targetModel : this.trainerModel;
        const datalistEl = role === 'target' ? this.targetModelList : this.trainerModelList;

        const providerKey = providerEl.value;
        const models = ModelCatalog.getModelsForProvider(providerKey);

        datalistEl.innerHTML = '';
        for (const model of models) {
            const opt = document.createElement('option');
            opt.value = model;
            datalistEl.appendChild(opt);
        }

        modelInput.placeholder = models.length > 0
            ? `e.g. ${models[0]}`
            : 'Enter model name...';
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
