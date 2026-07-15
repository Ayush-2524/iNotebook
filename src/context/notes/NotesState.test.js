import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NotesState from './NotesState';
import noteContext from './noteContext';

const TestComponent = () => {
  const { notes, deleteNote } = React.useContext(noteContext);

  return (
    <div>
      <span data-testid="note-count">{notes.length}</span>
      <button onClick={() => deleteNote(notes[0]._id)}>Delete</button>
    </div>
  );
};

test('deleteNote removes the selected note from state', async () => {
  render(
    <NotesState>
      <TestComponent />
    </NotesState>
  );

  expect(screen.getByTestId('note-count').textContent).toBe('6');

  await userEvent.click(screen.getByRole('button', { name: /delete/i }));

  expect(screen.getByTestId('note-count').textContent).toBe('5');
});
