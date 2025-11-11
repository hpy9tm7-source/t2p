import { useState } from 'react';
import { Button } from './components/Button';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Full Stack App</h1>
      <p>Count: {count}</p>
      <Button onClick={() => setCount(count + 1)} label="Increment" />
    </div>
  );
}

export default App;
