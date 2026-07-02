import Link from 'next/link';
import ErrorState from '@/components/common/ErrorState/ErrorState';
import Button from '@/components/ui/Button/Button';

export const metadata = { title: 'Access Denied' };

export default function ForbiddenPage() {
  return (
    <ErrorState
      code="403"
      icon="shieldCheck"
      title="You don't have access to this page"
      description="Your current role doesn't have permission to view this section. Contact your administrator if you believe this is a mistake."
      actionLabel="Back to Dashboard"
      actionHref="/dashboard"
      secondary={
        <Link href="/settings">
          <Button variant="secondary">View My Role</Button>
        </Link>
      }
    />
  );
}
