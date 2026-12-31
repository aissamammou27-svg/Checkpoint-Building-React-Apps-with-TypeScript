import { useState } from 'react'
import Greeting from './Greeting'
import Counter from './Counter'
import greetingCode from './Greeting.tsx?raw'
import counterCode from './Counter.tsx?raw'

export default function App() {
  // The demo owns the text input. Greeting only needs a string prop.
  const [name, setName] = useState('Aissam')

  return (
    <main>
      <header>
        <img src="./favicon.svg" width="42" height="42" alt="" />
        React + TypeScript
      </header>
      <h1>Props and state</h1>
      <p>Change the name or increment the counter, then open the source to see how each component works.</p>
      <div className="examples">
        <article>
          <h2><span>01</span> Greeting.tsx</h2>
          <div className="preview">
            <Greeting name={name.trim() || 'World'} />
            <label>Your name
              <input value={name} placeholder="World" onChange={event => setName(event.target.value)} />
            </label>
          </div>
          <details>
            <summary>View source</summary>
            <pre><code>{greetingCode}</code></pre>
          </details>
        </article>
        <article>
          <h2><span>02</span> Counter.tsx</h2>
          <div className="preview"><Counter /></div>
          <details>
            <summary>View source</summary>
            <pre><code>{counterCode}</code></pre>
          </details>
        </article>
      </div>
    </main>
  )
}
