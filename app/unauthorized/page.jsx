import Link from 'next/link';
import ErrorState from '@/components/common/ErrorState/ErrorState';
import Button from '@/components/ui/Button/Button';

export const metadata = { title: 'Unauthorized' };

export default function UnauthorizedPage() {
  return (
    <ErrorState
      code="401"
      icon="lock"
      title="Sign in required"
      description="You need to be signed in to view this page. Please log in with your ServiceDesk Pro account to continue."
      actionLabel="Go to Sign In"
      actionHref="/login"
      secondary={
        <Link href="/dashboard">
          <Button variant="secondary">Back to Dashboard</Button>
        </Link>
      }
    />
  );
}
