import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };
  static getDerivedStateFromError(error: Error): State { return { hasError: true, error }; }
  componentDidCatch(_: Error, info: ErrorInfo) { console.error('ErrorBoundary:', info); }
  render() {
    if (this.state.hasError) return (
      <div role="alert" className="flex flex-col items-center gap-4 py-24 px-6 text-center">
        <div className="text-5xl">💥</div>
        <div>
          <p className="font-bold text-lg text-txt mb-2">Something crashed</p>
          <p className="text-txt-2 text-sm max-w-sm">{this.state.error?.message}</p>
        </div>
        <button onClick={() => this.setState({ hasError: false, error: null })} className="btn-primary">
          Reload
        </button>
      </div>
    );
    return this.props.children;
  }
}
