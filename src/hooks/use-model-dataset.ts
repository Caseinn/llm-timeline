import { useCallback, useEffect, useState } from 'react';
import { MODELS_DATA_URL } from '@/lib/model-constants';
import type { LlmModel, ModelDataset, ModelDatasetMeta } from '@/types/epoch-model';

/**
 * Loading state for the timeline dataset request.
 */
export type DatasetStatus = 'loading' | 'ready' | 'error';

/**
 * Dataset fetch state and retry action.
 */
export interface UseModelDatasetResult {
	status: DatasetStatus;
	meta: ModelDatasetMeta | null;
	models: LlmModel[];
	reload: () => void;
}

const EMPTY_MODELS: LlmModel[] = [];

/**
 * Loads the static Epoch model dataset on the client.
 *
 * @returns Dataset status, metadata, models, and a retry callback.
 */
export function useModelDataset(): UseModelDatasetResult {
	const [requestId, setRequestId] = useState(0);
	const [status, setStatus] = useState<DatasetStatus>('loading');
	const [dataset, setDataset] = useState<ModelDataset | null>(null);

	useEffect(() => {
		const controller = new AbortController();
		setStatus('loading');

		fetch(MODELS_DATA_URL, { signal: controller.signal })
			.then(async (response) => {
				if (!response.ok) {
					throw new Error(`Dataset request failed: ${response.status}`);
				}
				return (await response.json()) as ModelDataset;
			})
			.then((nextDataset) => {
				setDataset(nextDataset);
				setStatus('ready');
			})
			.catch((error: unknown) => {
				if (error instanceof DOMException && error.name === 'AbortError') {
					return;
				}
				setStatus('error');
			});

		return () => controller.abort();
	}, [requestId]);

	const reload = useCallback(() => {
		setRequestId((current) => current + 1);
	}, []);

	return {
		status,
		meta: dataset?.meta ?? null,
		models: dataset?.models ?? EMPTY_MODELS,
		reload,
	};
}
