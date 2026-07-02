'use client';

import { useEffect } from 'react';
import ErrorState from '@/components/common/ErrorState/ErrorState';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // In production this would forward to an error logging service.
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      code="500"
      icon="warning"
      title="Something went wrong on our end"
      description="An unexpected error occurred while loading this page. Our team has been notified — please try again."
      actionLabel="Try Again"
      onAction={reset}
    />
  );
}
