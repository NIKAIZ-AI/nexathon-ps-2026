import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Portal boundary caught error:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="mx-auto my-12 max-w-2xl rounded-xl border border-[#FF4267]/40 bg-[#11101D] p-6 text-[#F5F3FF]">
          <h2 className="text-xl font-semibold text-[#F5F3FF]">
            Unable to display this section
          </h2>
          <p className="mt-2 text-sm text-[#B5B0C5]">
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, errorMessage: '' })}
            className="mt-4 rounded-lg border border-[#9261FF]/50 bg-[#9261FF]/15 px-4 py-2 text-sm font-medium text-[#F5F3FF] hover:bg-[#9261FF]/25"
          >
            Retry rendering
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
