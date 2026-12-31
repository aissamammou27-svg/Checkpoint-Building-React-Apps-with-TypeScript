import { useState } from 'react'

const Counter = () => {
  // Step 1: Keep count numeric. The initial 0 also lets TypeScript infer this type.
  const [count, setCount] = useState<number>(0)

  // Step 2: The click handler updates state and returns no value.
  const increment = (): void => {
    // Use the latest pending count, even if React batches multiple updates.
    setCount(previous => previous + 1)
  }

  // Step 3: Pass the handler itself so it runs only when the button is clicked.
  return (
    <div>
      <p aria-live="polite">Count: {count}</p>
      <button type="button" onClick={increment}>Increment</button>
    </div>
  )
}

export default Counter
