# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db).

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements
- Generate a new piece of advice by clicking the dice icon

### Screenshot

![](./preview.jpg)

### Links

- Solution URL: [GitHub Repo]()
- Live Site URL: [Live Demo]()

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript (fetch API)

### What I learned

I practiced using `fetch` with async/await to call the Advice Slip API. Example:

```js
async function adviceGenerator() {
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  adviceText.textContent = `"${data.slip.advice}"`;
}
```
