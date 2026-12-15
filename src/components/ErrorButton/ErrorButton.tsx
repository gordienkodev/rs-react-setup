import { useState } from 'react';

export function ErrorButton() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('Test Error Boundary');
  }

  return <button onClick={() => setHasError(true)}>Trigger Error</button>;
}
