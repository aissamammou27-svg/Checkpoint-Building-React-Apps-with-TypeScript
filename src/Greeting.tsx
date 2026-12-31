// Step 1: Describe the props this component requires.
// TypeScript will flag a missing name or a non-string value at the call site.
interface GreetingProps {
  name: string
}

// Step 2: Type the entire props object while destructuring its name property.
// The .tsx extension lets TypeScript check the JSX and infer the return type.
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>
}

export default Greeting
