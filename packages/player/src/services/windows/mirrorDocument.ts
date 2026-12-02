export class DocumentMirror {
  #source: Document;
  #target: Document;
  #copies = new Map<Element, Element>();
  #observer = new MutationObserver(() => this.#sync());

  constructor(source: Document, target: Document) {
    this.#source = source;
    this.#target = target;
  }

  start() {
    this.#sync();
    this.#observer.observe(this.#source.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    this.#observer.observe(this.#source.documentElement, { attributes: true });
  }

  stop() {
    this.#observer.disconnect();
    this.#copies.forEach((copy) => copy.remove());
    this.#copies.clear();
  }

  #sync() {
    this.#syncStyles();
    this.#syncAttributes();
  }

  #syncStyles() {
    const styles = [
      ...this.#source.head.querySelectorAll('style, link[rel="stylesheet"]'),
    ];

    this.#copies.forEach((copy, style) => {
      if (!styles.includes(style)) {
        copy.remove();
        this.#copies.delete(style);
      }
    });

    styles.forEach((style) => {
      const copy = this.#copies.get(style);
      if (copy?.outerHTML === style.outerHTML) {
        return;
      }
      const freshCopy = this.#target.importNode(style, true);
      if (copy) {
        copy.replaceWith(freshCopy);
      } else {
        this.#target.head.append(freshCopy);
      }
      this.#copies.set(style, freshCopy);
    });
  }

  #syncAttributes() {
    const source = this.#source.documentElement;
    const target = this.#target.documentElement;
    [...target.attributes]
      .filter((attribute) => !source.hasAttribute(attribute.name))
      .forEach((attribute) => target.removeAttribute(attribute.name));
    [...source.attributes].forEach((attribute) =>
      target.setAttribute(attribute.name, attribute.value),
    );
  }
}
