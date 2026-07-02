'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader/PageHeader';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import CustomerForm from '@/components/modules/customers/CustomerForm';
import { useToast } from '@/context/ToastContext';
import './NewCustomer.css';

export default function NewCustomerPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (form) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Customer added', `${form.name} has been added to your customer list.`);
      router.push('/customers');
    }, 700);
  };

  return (
    <div className="page new-customer-page">
      <PageHeader
        title="Add New Customer"
        breadcrumb={
          <Link href="/customers" className="new-customer-breadcrumb">
            <Icon name="chevronLeft" size={12} /> Back to Customers
          </Link>
        }
        description="Create a new customer record with contact, business and machine warranty details."
      />
      <Card padded className="new-customer-card">
        <CustomerForm onSubmit={handleSubmit} onCancel={() => router.push('/customers')} loading={loading} submitLabel="Create Customer" />
      </Card>
    </div>
  );
}
