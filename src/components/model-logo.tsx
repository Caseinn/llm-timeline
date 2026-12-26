import type { CSSProperties, ReactNode } from 'react';
import { getModelLogoAsset } from '@/lib/model-logos';

interface ModelLogoProps {
	modelName: string;
	organization: string;
}

function buildMaskStyle(url: string): CSSProperties {
	return {
		WebkitMaskImage: `url(${url})`,
		maskImage: `url(${url})`,
		WebkitMaskRepeat: 'no-repeat',
		maskRepeat: 'no-repeat',
		WebkitMaskPosition: 'center',
		maskPosition: 'center',
		WebkitMaskSize: 'contain',
		maskSize: 'contain',
	};
}

export function ModelLogo({ modelName, organization }: ModelLogoProps): ReactNode {
	const logo = getModelLogoAsset(modelName, organization);

	if (!logo) {
		return null;
	}

	if (logo.colorUrl && !logo.monoInDark) {
		return (
			<img
				src={logo.colorUrl}
				alt=""
				aria-hidden="true"
				width={16}
				height={16}
				loading="lazy"
				decoding="async"
				className="size-4 shrink-0 self-center object-contain"
			/>
		);
	}

	if (logo.colorUrl) {
		return (
			<>
				<img
					src={logo.colorUrl}
					alt=""
					aria-hidden="true"
					width={16}
					height={16}
					loading="lazy"
					decoding="async"
					className="size-4 shrink-0 self-center object-contain dark:hidden"
				/>
				<span
					aria-hidden="true"
					className="bg-muted-foreground group-hover:bg-foreground hidden size-4 shrink-0 self-center transition-colors dark:block"
					style={buildMaskStyle(logo.monoUrl)}
				/>
			</>
		);
	}

	return (
		<span
			aria-hidden="true"
			className="bg-muted-foreground group-hover:bg-foreground size-4 shrink-0 self-center transition-colors"
			style={buildMaskStyle(logo.monoUrl)}
		/>
	);
}
