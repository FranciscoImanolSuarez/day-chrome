import { render, screen, fireEvent } from '@testing-library/react';
import { TodoList } from '../TodoList';
import { ChromeStorageService } from '@/services/storage/chromeStorage';

// Mock ChromeStorageService
vi.mock('@/services/storage/chromeStorage', () => ({
  ChromeStorageService: vi.fn().mockImplementation(() => ({
    get: vi.fn().mockResolvedValue([]),
    set: vi.fn().mockResolvedValue(undefined),
  })),
}));

describe('TodoList Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders empty state correctly', () => {
    render(<TodoList />);
    expect(screen.getByPlaceholderText(/add a new todo/i)).toBeInTheDocument();
  });

  it('adds a new todo', async () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const todoText = 'New Todo Item';

    fireEvent.change(input, { target: { value: todoText } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });

    expect(await screen.findByText(todoText)).toBeInTheDocument();
  });

  it('toggles todo completion', async () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    // Add a todo
    fireEvent.change(input, { target: { value: 'Test Todo' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });

    // Find and click the checkbox
    const checkbox = await screen.findByRole('checkbox');
    fireEvent.click(checkbox);

    // Verify the todo is marked as completed
    expect(checkbox).toBeChecked();
  });

  it('deletes a todo', async () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const todoText = 'Todo to delete';

    // Add a todo
    fireEvent.change(input, { target: { value: todoText } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });

    // Find and click the delete button
    const deleteButton = await screen.findByLabelText('Delete todo');
    fireEvent.click(deleteButton);

    // Verify the todo is removed
    expect(screen.queryByText(todoText)).not.toBeInTheDocument();
  });

  it('persists todos in storage', async () => {
    const mockStorage = new ChromeStorageService();
    render(<TodoList />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    // Add a todo
    fireEvent.change(input, { target: { value: 'Persistent Todo' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });

    // Verify storage was called
    expect(mockStorage.set).toHaveBeenCalled();
  });
});
