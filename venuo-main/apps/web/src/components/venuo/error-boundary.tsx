'use client';

import { Component, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class PublicErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  // Static method - NO 'override' keyword
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  // Instance method - 'override' keyword is required
  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Public layout error:', error, errorInfo);
  }

  // Instance method - 'override' keyword is required
  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}