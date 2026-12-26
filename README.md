# Parking Jam

The lane is full of cars and everybody has gone for chai. Get the auto out.

**Play it: https://shineyrbl-byte.github.io/parking-jam/**

![Parking Jam](screenshot.png)

## How to play

Drag the cars. Each one rolls only forwards and backwards. Get the yellow auto out through the gap on the right. There are undo and hint buttons, 19 levels, and a button that makes a new jam.

## How it works

The computer tries all positions in order, so it always knows the fewest moves possible. The levels came from a search over about ten thousand random jams. The hardest one needs 25 moves. The hint is the first move of the shortest answer from where you are now.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
