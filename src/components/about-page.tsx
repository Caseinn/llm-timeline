import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { faqItems } from '@/lib/faq';
import { pageContainer } from '@/lib/layout';
import { formatCount } from '@/lib/model-format';
import { sourceAttribution, sourceDataUrl } from '@/lib/site';
import type { ModelDatasetMeta } from '@/types/epoch-model';

interface AboutPageProps {
	meta: ModelDatasetMeta;
}

function AboutSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
	const headingId = `${id}-heading`;

	return (
		<section id={id} aria-labelledby={headingId}>
			<h2 id={headingId} className="text-foreground mb-3 text-[15px] leading-[1.5] font-medium">
				{title}
			</h2>
			{children}
		</section>
	);
}

export function AboutPage({ meta }: AboutPageProps): ReactNode {
	return (
		<section aria-labelledby="about-heading">
			<div className={`${pageContainer} pt-12`}>
				<h1
					id="about-heading"
					className="text-foreground font-mono text-[22px] leading-[1.3] font-normal tracking-[-0.03em] text-balance"
				>
					About
				</h1>
				<p className="text-muted-foreground mt-2 text-[15px] leading-[1.6]">
					LLM Timeline lists language models released from 2018 to today, drawn from Epoch AI's
					public research data. LLMs are the AI systems behind chatbots and writing assistants.
				</p>

				<div className="mt-10 space-y-10">
					<AboutSection id="data" title="What You'll Find Here">
						<div className="text-muted-foreground space-y-3 text-[15px] leading-[1.6]">
							<p>
								The timeline has {formatCount(meta.count)} entries. Most are language models that
								can write, chat, or answer questions. Some also work with images, code, or reasoning
								tasks.
							</p>
							<p>
								The list excludes earlier or dedicated non-generative tools such as word2vec,
								n-grams, and embedding or retrieval models built only for search. Some entries are
								historical language models or models that also list embedding, classification,
								part-of-speech, or multimodal tasks alongside language tasks.
							</p>
							<p>
								Click any model name to open its announcement or research paper when one is
								available. The site rebuilds the list automatically when Epoch AI's data changes.
							</p>
						</div>
					</AboutSection>

					<AboutSection id="source" title="Where the Data Comes From">
						<div className="text-muted-foreground space-y-3 text-[15px] leading-[1.6]">
							<p>
								Data comes from{' '}
								<a
									href={sourceDataUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="text-foreground decoration-muted-foreground/50 inline-flex items-center gap-1 underline-offset-[3px] hover:underline"
								>
									{sourceAttribution}
									<ArrowUpRight className="size-3.5" weight="bold" aria-hidden="true" />
								</a>
								. Epoch AI is a research group that tracks AI models. Their data is free to use
								under CC BY 4.0, as long as the source is credited.
							</p>
						</div>
					</AboutSection>

					<AboutSection id="faq" title="Frequently Asked Questions">
						<div className="divide-border border-border divide-y border-y">
							{faqItems.map((item) => (
								<details key={item.question} className="group py-3">
									<summary className="text-foreground flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] leading-[1.5] font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]">
										{item.question}
										<span
											aria-hidden="true"
											className="text-muted-foreground shrink-0 font-mono text-lg leading-none transition-transform group-open:rotate-45"
										>
											+
										</span>
									</summary>
									<p className="text-muted-foreground pt-2 text-[15px] leading-[1.6]">
										{item.answer}
									</p>
								</details>
							))}
						</div>
					</AboutSection>
				</div>
			</div>
		</section>
	);
}
