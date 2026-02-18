class ModelCatalog {
    static PROVIDERS = {
        together: {
            label: 'Together.ai',
            models: [
                'meta-llama/Llama-3.3-70B-Instruct-Turbo',
                'meta-llama/Meta-Llama-3.1-405B-Instruct-Turbo',
                'meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo',
                'meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo',
                'meta-llama/Llama-3-70b-chat-hf',
                'meta-llama/Llama-3-8b-chat-hf',
                'mistralai/Mixtral-8x22B-Instruct-v0.1',
                'mistralai/Mixtral-8x7B-Instruct-v0.1',
                'mistralai/Mistral-7B-Instruct-v0.3',
                'Qwen/Qwen2.5-72B-Instruct-Turbo',
                'Qwen/Qwen2.5-7B-Instruct-Turbo',
                'NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO',
                'deepseek-ai/DeepSeek-V3',
                'deepseek-ai/DeepSeek-R1',
                'google/gemma-2-27b-it',
                'google/gemma-2-9b-it',
            ]
        },
        replicate: {
            label: 'Replicate',
            models: [
                'meta/llama-3.1-405b-instruct',
                'meta/llama-3-70b-instruct',
                'meta/llama-3-8b-instruct',
                'meta/llama-2-70b-chat',
                'mistralai/mixtral-8x7b-instruct-v0.1',
                'mistralai/mistral-7b-instruct-v0.2',
            ]
        },
        anthropic: {
            label: 'Anthropic',
            models: [
                'claude-sonnet-4-20250514',
                'claude-opus-4-20250514',
                'claude-3-7-sonnet-20250219',
                'claude-3-5-sonnet-20241022',
                'claude-3-5-haiku-20241022',
                'claude-3-opus-20240229',
                'claude-3-haiku-20240307',
            ]
        },
        openai: {
            label: 'OpenAI',
            models: [
                'gpt-4o',
                'gpt-4o-mini',
                'gpt-4-turbo',
                'o3',
                'o3-mini',
                'o1',
                'o1-mini',
                'gpt-4',
                'gpt-3.5-turbo',
            ]
        }
    };

    static getModelsForProvider(providerKey) {
        const provider = ModelCatalog.PROVIDERS[providerKey];
        if (!provider) return [];
        return provider.models;
    }

    static getProviderLabel(providerKey) {
        const provider = ModelCatalog.PROVIDERS[providerKey];
        if (!provider) return providerKey;
        return provider.label;
    }

    static getAllProviderKeys() {
        return Object.keys(ModelCatalog.PROVIDERS);
    }
}
