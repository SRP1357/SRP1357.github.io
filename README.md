# personal-website

A running record, all on one page. Plain HTML and CSS, with a few lines of JavaScript. Nothing to install or build. To preview it, open `index.html` in a browser.

## Adding something new

Open `index.html`, find the section (they are marked `EXPERIENCE`, `PUBLICATIONS` and so on), paste the matching block at the top of its list, and change the words. The layout takes care of itself. Delete any line you don't need.

**Experience** goes inside the year it started

```html
      <article>
        <h4>Company</h4>
        <p class="role">Title · Internship</p>
        <p class="date">Jan 2027 - May 2027 · 5 mos</p>
        <p>(Optional line, like a lab name)</p>
        <ul>
          <li>First point</li>
          <li>Second point</li>
        </ul>
      </article>
```

To add a short description beside a name, in smaller grey text, use this heading:

```html
        <h4>Company <span class="whole about">(What it does)</span></h4>
```

For something you're still doing, use this date line. The month count updates by itself:

```html
        <p class="date">Jan 2027 - Present · <span data-since="2027-01">1 mo</span></p>
```

**New year** goes above the other years, with its entries inside

```html
  <div class="year">
    <h3>2027</h3>
    <div>

    </div>
  </div>
```

**Publications**

```html
    <article>
      <h3>Paper title</h3>
      <div>
        <p class="venue">Conference or journal, and year</p>
        <p>(Optional line, like a lab name)</p>
        <p><a href="https://...">Link to Paper</a></p>
      </div>
    </article>
```

**Honors & awards**

```html
    <article>
      <h3>Award name</h3>
      <p>Who it was from, or when</p>
    </article>
```

**Education**

```html
    <article>
      <h3>School</h3>
      <p>Degree</p>
      <p class="date">Aug 2027 – May 2029</p>
      <p>Activities and societies: ...</p>
    </article>
```
