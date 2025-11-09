import { useState } from 'react';

function UserForm() {
  const [name, setName] = useState('');

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Your name: {name}</p>
    </div>
  );
}
export default UserForm;
