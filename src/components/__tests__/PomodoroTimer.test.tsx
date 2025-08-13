import { render, screen, fireEvent, act } from '@testing-library/react';
import PomodoroTimer from '../PomodoroTimer';

describe('PomodoroTimer Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('renders initial state correctly', () => {
    render(<PomodoroTimer />);
    expect(screen.getByText('25:00')).toBeInTheDocument();
    expect(screen.getByText(/start/i)).toBeInTheDocument();
  });

  it('starts countdown when start button is clicked', async () => {
    render(<PomodoroTimer />);
    
    fireEvent.click(screen.getByText(/start/i));
    
    // Fast-forward 1 second
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('24:59')).toBeInTheDocument();
  });

  it('pauses countdown when pause button is clicked', () => {
    render(<PomodoroTimer />);
    
    // Start timer
    fireEvent.click(screen.getByText(/start/i));
    
    // Advance 1 second
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Pause timer
    fireEvent.click(screen.getByText(/pause/i));
    
    // Advance another second
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Time should still show 24:59
    expect(screen.getByText('24:59')).toBeInTheDocument();
  });

  it('resets timer when reset button is clicked', () => {
    render(<PomodoroTimer />);
    
    // Start and advance timer
    fireEvent.click(screen.getByText(/start/i));
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    // Reset timer
    fireEvent.click(screen.getByText(/reset/i));

    // Should be back to initial state
    expect(screen.getByText('25:00')).toBeInTheDocument();
  });

  it('completes pomodoro and shows break timer', () => {
    render(<PomodoroTimer />);
    
    // Start timer
    fireEvent.click(screen.getByText(/start/i));
    
    // Fast-forward 25 minutes
    act(() => {
      vi.advanceTimersByTime(25 * 60 * 1000);
    });

    // Should show break timer
    expect(screen.getByText('05:00')).toBeInTheDocument();
  });
});
