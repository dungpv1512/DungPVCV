import { describe, expect, it } from 'vitest';
import { emphasis, esc, highlight, plain, telHref } from '../src/render/html';
import { highlightCSharp } from '../src/render/code';

describe('esc', () => {
  it('escapes HTML-significant characters', () => {
    expect(esc(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  });
});

describe('highlight', () => {
  const terms = ['Redis', 'StackExchange.Redis', 'Redis atomic locking', '.NET', 'C#/.NET'];

  it('prefers the longest term and never nests marks', () => {
    const out = highlight('use Redis atomic locking with StackExchange.Redis', terms);
    expect(out).toBe('use <mark>Redis atomic locking</mark> with <mark>StackExchange.Redis</mark>');
    expect(out).not.toMatch(/<mark>[^<]*<mark>/);
  });

  it('respects word boundaries', () => {
    expect(highlight('ASP.NET MVC and .NET Core', terms)).toBe('ASP.NET MVC and <mark>.NET</mark> Core');
    expect(highlight('C#/.NET backend APIs', terms)).toBe('<mark>C#/.NET</mark> backend APIs');
  });

  it('escapes the text before marking it (no HTML injection)', () => {
    expect(highlight('<script>alert(1)</script> Redis', terms)).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt; <mark>Redis</mark>',
    );
  });

  it('returns escaped text when there are no terms', () => {
    expect(highlight('a < b', [])).toBe('a &lt; b');
  });
});

describe('emphasis / plain', () => {
  it('turns *words* into the gradient accent', () => {
    expect(emphasis('Things I have *helped build*.')).toBe('Things I have <em class="grad">helped build</em>.');
    expect(plain('Things I have *helped build*.')).toBe('Things I have helped build.');
  });
});

describe('telHref', () => {
  it('keeps only digits and the leading plus', () => {
    expect(telHref('+84 332 051 495')).toBe('tel:+84332051495');
  });
});

describe('highlightCSharp', () => {
  it('colours keywords, strings and numbers and escapes everything', () => {
    const html = highlightCSharp('public int Years { get; } = 6; // "<b>"');
    expect(html).toContain('<span class="tok-keyword">public</span>');
    expect(html).toContain('<span class="tok-prop">Years</span>');
    expect(html).toContain('<span class="tok-number">6</span>');
    expect(html).toContain('<span class="tok-comment">// &quot;&lt;b&gt;&quot;</span>');
    expect(html).not.toContain('<b>');
  });
});
