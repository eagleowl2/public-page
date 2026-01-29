import markdownIt from "markdown-it";

import { container } from "@mdit/plugin-container";
import { attrs } from "@mdit/plugin-attrs";

function htmlContainer(tagName) {
	return {
		openRender(tokens, index) {
			const attrs = tokens[index].attrs || [];

			const attrString = attrs
				.map(([name, value]) => `${name}="${value}"`)
				.join(" ");

			return `<${tagName}${attrString ? " " + attrString : ""}>\n`;
		},
		closeRender() {
			return `</${tagName}>\n`;
		},
	};
}

export default function markdownItConfig(eleventyConfig) {
	eleventyConfig.setLibrary(
		"md",
		markdownIt({
			html: true,
			breaks: true,
			linkify: true,
			typographer: false,
		})
			.use(attrs)
			.use(container, { name: "wrapper" })

			.use(container, {
				name: "div",
				...htmlContainer("div"),
			})

			.use(container, {
				name: "section",
				...htmlContainer("section"),
			})

			.use(container, {
				name: "aside",
				...htmlContainer("aside"),
			}),
	);
}
