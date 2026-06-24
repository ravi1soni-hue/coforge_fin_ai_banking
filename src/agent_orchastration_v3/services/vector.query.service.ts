import { VectorRepository } from "../../repo/vector.repo.js";
import type { VectorSearchOptions } from "../../repo/vector.repo.js";

export type { VectorSearchOptions };

export class VectorQueryService {
  private readonly vectorRepo: VectorRepository;

  constructor({ vectorRepo }: { vectorRepo: VectorRepository }) {
    this.vectorRepo = vectorRepo;
  }

  /**
   * No-embedding mode: skip vector DB / RAG and return a blank context.
   */
  async getContext(
    userId: string,
    query: string,
    options: VectorSearchOptions = {}
  ): Promise<string> {
    if (!query?.trim()) return "";

    return "";
  }
}
