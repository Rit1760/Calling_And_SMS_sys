import ErrorState from '@/components/common/ErrorState/ErrorState';

export const metadata = { title: 'Page Not Found' };

export default function NotFound() {
  return (
    <ErrorState
      code="404"
      icon="globalSearch"
      title="This page took a wrong turn"
      description="The page you're looking for doesn't exist or may have been moved. Check the URL or head back to your dashboard."
    />
  );
}
