type Faq = [string, string];

export function faqSchema(faqs: Faq[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map(([name, text]) => ({
			"@type": "Question",
			name,
			acceptedAnswer: { "@type": "Answer", text },
		})),
	};
}

export function GuideFaq({ faqs, heading = "Straight answers." }: { faqs: Faq[]; heading?: string }) {
	return (
		<section className="section light">
			<div className="shell narrow">
				<p className="eyebrow dark">Questions</p>
				<h2>{heading}</h2>
				<div className="quote-faq">
					{faqs.map(([question, answer]) => (
						<details key={question}>
							<summary>{question}</summary>
							<p>{answer}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}
