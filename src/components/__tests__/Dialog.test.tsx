import { render, screen, fireEvent } from '@testing-library/react';
import { Dialog, DialogTrigger, DialogContent } from '../Dialog/Dialog';

describe('Dialog Component', () => {
  it('shows dialog when trigger is clicked', () => {
    render(
      <Dialog>
        <DialogTrigger>Open Dialog</DialogTrigger>
        <DialogContent>
          <p>Dialog Content</p>
        </DialogContent>
      </Dialog>
    );

    // Dialog should be closed initially
    expect(screen.queryByText('Dialog Content')).not.toBeInTheDocument();

    // Click the trigger button
    fireEvent.click(screen.getByText('Open Dialog'));

    // Dialog should be visible
    expect(screen.getByText('Dialog Content')).toBeInTheDocument();
  });

  it('closes when the close button is clicked', () => {
    render(
      <Dialog>
        <DialogTrigger>Open Dialog</DialogTrigger>
        <DialogContent>
          <p>Dialog Content</p>
        </DialogContent>
      </Dialog>
    );

    // Open the dialog
    fireEvent.click(screen.getByText('Open Dialog'));
    expect(screen.getByText('Dialog Content')).toBeInTheDocument();

    // Click the close button
    fireEvent.click(screen.getByLabelText('Close'));

    // Dialog should be closed
    expect(screen.queryByText('Dialog Content')).not.toBeInTheDocument();
  });

  it('applies custom className to content', () => {
    render(
      <Dialog>
        <DialogTrigger>Open Dialog</DialogTrigger>
        <DialogContent className="custom-class">
          <p>Dialog Content</p>
        </DialogContent>
      </Dialog>
    );

    fireEvent.click(screen.getByText('Open Dialog'));
    const dialogContent = screen.getByRole('dialog');
    expect(dialogContent).toHaveClass('custom-class');
  });
});
