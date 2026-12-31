# Checkpoint Building React Apps with TypeScript

[Try the two components](https://aissamammou27-svg.github.io/Checkpoint-Building-React-Apps-with-TypeScript/) and use **View source** to read the commented TSX alongside the live examples.

## Conversion steps

1. Start with Vite’s React TypeScript template. Use `.tsx` for components that contain JSX. The automatic JSX runtime removes the need for the default React import.
2. In [Greeting.tsx](src/Greeting.tsx), define `GreetingProps` with a required `name: string`. Annotate the object being destructured so TypeScript checks the value supplied by the parent. Keep the original greeting and default export.
3. In [Counter.tsx](src/Counter.tsx), import `useState` and use `useState<number>(0)`. TypeScript can infer the number from zero, but the explicit type makes the intended state clear.
4. Declare the increment handler’s return type as `void`. Pass a functional update to the setter so each increment uses the latest pending value. Keep the button connected to the handler through `onClick`.
5. Render both in [App.tsx](src/App.tsx). The example input changes the name prop without resetting the counter. The source panels use Vite’s raw imports to show the actual component files.

## Run locally

Install dependencies with `npm ci`, then run `npm run dev`. Use `npm run lint` and `npm run build` to run static checks, TypeScript compilation checks and the Vite production build.
