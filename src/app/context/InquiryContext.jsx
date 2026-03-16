'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'keshaw-inquiries-v2';

const InquiryContext = createContext(undefined);

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const sanitizeString = (value) => (typeof value === 'string' ? value.trim() : '');

export function InquiryProvider({ children }) {
  const [inquiries, setInquiries] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setInquiries(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load inquiries:', error);
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
  }, [inquiries, isReady]);

  const addInquiry = useCallback((payload) => {
    const inquiry = {
      id: generateId(),
      name: sanitizeString(payload?.name),
      email: sanitizeString(payload?.email),
      phone: sanitizeString(payload?.phone),
      company: sanitizeString(payload?.company),
      message: sanitizeString(payload?.message),
      quantity: sanitizeString(payload?.quantity),
      preferredContact: sanitizeString(payload?.preferredContact) || 'phone',
      productId: sanitizeString(payload?.productId),
      productSlug: sanitizeString(payload?.productSlug),
      productName: sanitizeString(payload?.productName) || 'General Inquiry',
      productImage: sanitizeString(payload?.productImage),
      partNumber: sanitizeString(payload?.partNumber),
      source: sanitizeString(payload?.source) || 'website',
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setInquiries((previous) => [inquiry, ...previous]);
    return inquiry;
  }, []);

  const updateInquiryStatus = useCallback((id, status) => {
    setInquiries((previous) =>
      previous.map((inquiry) =>
        inquiry.id === id
          ? {
              ...inquiry,
              status,
              updatedAt: new Date().toISOString(),
              ...(status === 'resolved' ? { resolvedAt: new Date().toISOString() } : {}),
            }
          : inquiry
      )
    );
  }, []);

  const deleteInquiry = useCallback((id) => {
    setInquiries((previous) => previous.filter((inquiry) => inquiry.id !== id));
  }, []);

  const clearAllInquiries = useCallback(() => {
    setInquiries([]);
  }, []);

  const exportToCSV = useCallback(() => {
    if (!inquiries.length) return;

    const headers = [
      'Date',
      'Status',
      'Name',
      'Email',
      'Phone',
      'Company',
      'Product',
      'Part Number',
      'Quantity',
      'Preferred Contact',
      'Message',
    ];

    const rows = inquiries.map((inquiry) => [
      new Date(inquiry.createdAt).toLocaleString(),
      inquiry.status,
      inquiry.name,
      inquiry.email,
      inquiry.phone,
      inquiry.company,
      inquiry.productName,
      inquiry.partNumber,
      inquiry.quantity,
      inquiry.preferredContact,
      inquiry.message.replace(/\n/g, ' '),
    ]);

    const csv = [headers, ...rows]
      .map((line) => line.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `keshaw-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }, [inquiries]);

  const counts = useMemo(() => {
    const summary = { total: inquiries.length, new: 0, inProgress: 0, resolved: 0 };
    for (const inquiry of inquiries) {
      if (inquiry.status === 'new') summary.new += 1;
      if (inquiry.status === 'in-progress') summary.inProgress += 1;
      if (inquiry.status === 'resolved') summary.resolved += 1;
    }
    return summary;
  }, [inquiries]);

  const value = useMemo(
    () => ({
      isReady,
      inquiries,
      counts,
      addInquiry,
      updateInquiryStatus,
      deleteInquiry,
      clearAllInquiries,
      exportToCSV,
    }),
    [addInquiry, clearAllInquiries, counts, deleteInquiry, exportToCSV, inquiries, isReady, updateInquiryStatus]
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error('useInquiry must be used inside InquiryProvider');
  }
  return context;
}

export default InquiryContext;
