export class VectorQueryService {
    vectorRepo;
    constructor({ vectorRepo }) {
        this.vectorRepo = vectorRepo;
    }
    /**
     * No-embedding mode: skip vector DB / RAG and return a blank context.
     */
    async getContext(userId, query, options = {}) {
        if (!query?.trim())
            return "";
        return "";
    }
}
