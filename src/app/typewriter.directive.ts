import { AfterViewInit, Directive, ElementRef, OnDestroy } from '@angular/core';

// types out the element's text, keeping its markup
@Directive({
  selector: '[appTypewriter]',
  standalone: true,
})
export class TypewriterDirective implements AfterViewInit, OnDestroy {
  private timer?: ReturnType<typeof setInterval>;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = this.host.nativeElement;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes: { node: Text; text: string }[] = [];
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (!node.data.trim()) continue;
      nodes.push({ node, text: node.data });
      node.data = '';
    }

    const total = nodes.reduce((sum, n) => sum + n.text.length, 0);
    // at most about a second, whatever the length
    const delay = Math.min(25, 1000 / Math.max(total, 1));
    let index = 0;
    let shown = 0;

    el.setAttribute('aria-busy', 'true');
    this.timer = setInterval(() => {
      const current = nodes[index];
      if (!current) {
        this.stop();
        return;
      }
      current.node.data = current.text.slice(0, ++shown);
      if (shown >= current.text.length) {
        index++;
        shown = 0;
      }
    }, delay);
  }

  ngOnDestroy() {
    this.stop();
  }

  private stop() {
    clearInterval(this.timer);
    this.host.nativeElement.removeAttribute('aria-busy');
  }
}
