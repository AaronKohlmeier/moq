// Bun has no DOMParser. Give tests xmldom's, made to stop at the first error and answer it the way
// Gecko and the DOM spec do, with a `parsererror` root, so the TTML decoder sees what a browser gives it.
import { DOMImplementation, DOMParser as XmlDomParser, onErrorStopParsing } from "@xmldom/xmldom";

class DOMParser {
	parseFromString(text: string, type: string): Document {
		try {
			return new XmlDomParser({ onError: onErrorStopParsing }).parseFromString(
				text,
				type as "application/xml",
			) as unknown as Document;
		} catch {
			const gecko = "http://www.mozilla.org/newlayout/xml/parsererror.xml";
			return new DOMImplementation().createDocument(gecko, "parsererror") as unknown as Document;
		}
	}
}

if (typeof globalThis.DOMParser === "undefined") {
	globalThis.DOMParser = DOMParser as unknown as typeof globalThis.DOMParser;
}
