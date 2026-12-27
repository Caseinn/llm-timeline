import type { FaqItem } from '@/types/faq';

/**
 * Frequently asked questions about the timeline, its filter, and its data source.
 */
export const faqItems: FaqItem[] = [
	{
		question: 'What Is an LLM?',
		answer:
			'LLM stands for "large language model." It is an AI system trained on a large amount of text so it can write, answer questions, summarize, or solve problems. Most chatbots and writing assistants are built on LLMs.',
	},
	{
		question: 'Why Does the Timeline Start in 2018?',
		answer:
			'The timeline starts in 2018, when BERT and GPT-1 were released. Earlier systems such as word2vec and n-grams are left out because they are static representations or count-based tools rather than modern neural language models.',
	},
	{
		question: 'Where Does the Data Come From?',
		answer:
			'The site uses Epoch AI\'s public "Data on AI models" collection. Epoch AI is a research group that tracks AI models, and their data is free to reuse under CC BY 4.0 as long as the source is credited.',
	},
	{
		question: 'How Often Is the Timeline Updated?',
		answer:
			"An automatic job checks Epoch AI's data once a day. When new models pass the filter, the site rebuilds with a fresh copy. If nothing changed, the site stays as it is.",
	},
	{
		question: 'Why Do Some Models Have No External Link?',
		answer:
			'Epoch AI does not always have a public announcement or research paper for a model. Those models still appear in the list, but they have no link.',
	},
];
