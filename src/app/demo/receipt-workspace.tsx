'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { dateFromToday, receiptListSchema, receiptSchema, toReceiptCsv, warrantyStatus, type DemoReceipt } from '@/lib/demo-receipts';
import styles from './workspace.module.css';

const storage = 'reciptor-demo-receipts-v1';
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const dates = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const dateLabel = (date: string) => dates.format(new Date(`${date}T00:00:00Z`));

function samples(): DemoReceipt[] {
  return [
    { id: 'sample-monitor', item: '27-inch monitor', merchant: 'Harbor Electronics', amount: 329, purchase: dateFromToday(-37), warranty: dateFromToday(328) },
    { id: 'sample-kettle', item: 'Electric kettle', merchant: 'Pine House Supply', amount: 64.5, purchase: dateFromToday(-403), warranty: dateFromToday(-38) },
    { id: 'sample-light', item: 'Desk lamp', merchant: 'Pine House Supply', amount: 42, purchase: dateFromToday(-15), warranty: '' },
  ];
}

export default function ReceiptWorkspace({ accountsConfigured }: { accountsConfigured: boolean }) {
  const [receipts, setReceipts] = useState<DemoReceipt[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All receipts');
  const [editing, setEditing] = useState<DemoReceipt | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [storageError, setStorageError] = useState('');
  const itemInput = useRef<HTMLInputElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const deleteDialog = useRef<HTMLDialogElement>(null);
  const [pendingDeletion, setPendingDeletion] = useState<DemoReceipt | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storage);
      setReceipts(stored ? receiptListSchema.parse(JSON.parse(stored)) : samples());
    } catch {
      setReceipts(samples());
      setStorageError('Saved demo data could not be read. Sample receipts are shown.');
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (showForm) itemInput.current?.focus();
  }, [showForm, editing]);

  function save(next: DemoReceipt[], message: string) {
    setReceipts(next);
    setNotice(message);
    try {
      localStorage.setItem(storage, JSON.stringify(next));
      setStorageError('');
    } catch {
      setStorageError('Browser storage is unavailable. Changes last until this page closes.');
    }
  }

  function openEditor(receipt: DemoReceipt | null) {
    setEditing(receipt);
    setShowForm(true);
    setError('');
    setNotice('');
  }

  function closeEditor() {
    setShowForm(false);
    setEditing(null);
    setError('');
    addButton.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing && receipts.length >= 250) {
      setError('This demo holds up to 250 receipts. Remove a receipt before adding another.');
      return;
    }
    const values = new FormData(event.currentTarget);
    const result = receiptSchema.safeParse({
      id: editing?.id ?? crypto.randomUUID(),
      item: values.get('item'),
      merchant: values.get('merchant'),
      amount: Math.round(Number(values.get('amount')) * 100) / 100,
      purchase: values.get('purchase'),
      warranty: values.get('warranty'),
    });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    const next = editing ? receipts.map((receipt) => receipt.id === editing.id ? result.data : receipt) : [result.data, ...receipts];
    save(next, editing ? 'Receipt updated.' : 'Receipt added.');
    closeEditor();
  }

  function confirmRemoval() {
    if (!pendingDeletion) return;
    save(receipts.filter(({ id }) => id !== pendingDeletion.id), 'Receipt removed.');
    if (editing?.id === pendingDeletion.id) closeEditor();
    deleteDialog.current?.close();
    addButton.current?.focus();
  }

  function exportCsv() {
    const blob = new Blob([toReceiptCsv(receipts)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'reciptor-demo-receipts.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('CSV exported.');
  }

  const today = dateFromToday();
  const normalized = query.trim().toLowerCase();
  const visible = receipts.filter((entry) =>
    `${entry.item} ${entry.merchant}`.toLowerCase().includes(normalized) &&
    (filter === 'All receipts' || warrantyStatus(entry.warranty, today) === filter));
  const active = receipts.filter((entry) => warrantyStatus(entry.warranty, today) === 'Active').length;

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>Reciptor</Link>
        {accountsConfigured && <Link href="/auth/login">Sign in to Reciptor</Link>}
      </header>
      <section className={styles.intro}>
        <p className={styles.demoLabel}>Sample workspace</p>
        <h1>Receipts and warranties</h1>
        <p>Try the receipt tracker with sample purchases. Any changes you make stay in this browser.</p>
      </section>
      <div className={styles.stats} aria-label="Receipt totals">
        <div><span>Receipts</span><strong>{ready ? receipts.length : '–'}</strong></div>
        <div><span>Active warranties</span><strong>{ready ? active : '–'}</strong></div>
        <div><span>Purchase total</span><strong>{ready ? money.format(receipts.reduce((sum, entry) => sum + entry.amount, 0)) : '–'}</strong></div>
      </div>
      <div className={styles.feedback} role="status">{storageError || notice}</div>
      <section className={styles.panel} aria-labelledby="receipt-heading">
        <div className={styles.panelHeading}>
          <h2 id="receipt-heading">Receipt book</h2>
          <div className={styles.actions}>
            <button type="button" onClick={exportCsv} disabled={!receipts.length}>Export CSV</button>
            <button ref={addButton} type="button" className={styles.primary} onClick={() => openEditor(null)} disabled={!ready}>Add receipt</button>
          </div>
        </div>
        {showForm && <form key={editing?.id ?? 'new'} className={styles.form} onSubmit={submit} aria-labelledby="editor-heading">
          <h3 id="editor-heading">{editing ? 'Edit receipt' : 'New receipt'}</h3>
          <div className={styles.fields}>
            <label>Item name<input ref={itemInput} name="item" required maxLength={100} defaultValue={editing?.item} /></label>
            <label>Merchant<input name="merchant" required maxLength={80} defaultValue={editing?.merchant} /></label>
            <label>Amount (USD)<input name="amount" type="number" min=".01" max="1000000" step=".01" required defaultValue={editing?.amount} /></label>
            <label>Purchase date<input name="purchase" type="date" required defaultValue={editing?.purchase ?? today} /></label>
            <label>Warranty ends (optional)<input name="warranty" type="date" defaultValue={editing?.warranty} /></label>
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <div className={styles.actions}><button type="submit" className={styles.primary}>Save receipt</button><button type="button" onClick={closeEditor}>Cancel</button></div>
        </form>}
        <div className={styles.filters}>
          <label>Search receipts<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <label>Warranty status<select value={filter} onChange={(event) => setFilter(event.target.value)}>
            {['All receipts', 'Active', 'Expired', 'No warranty'].map((option) => <option key={option}>{option}</option>)}
          </select></label>
        </div>
        {!ready && <p className={styles.empty} role="status">Opening sample receipts…</p>}
        {ready && !visible.length && <p className={styles.empty}>{receipts.length ? 'No receipts match your filters.' : 'Your receipt book is empty. Add a receipt to get started.'}</p>}
        <ul className={styles.list}>
          {visible.map((entry) => {
            const status = warrantyStatus(entry.warranty, today);
            return <li key={entry.id} className={styles.row}>
              <div><strong>{entry.item}</strong><span>{entry.merchant} · {dateLabel(entry.purchase)}</span></div>
              <div><strong>{money.format(entry.amount)}</strong><span>{status}{entry.warranty && ` · ${dateLabel(entry.warranty)}`}</span></div>
              <div className={styles.rowActions}>
                <button type="button" aria-label={`Edit ${entry.item}`} onClick={() => openEditor(entry)}>Edit</button>
                <button type="button" aria-label={`Remove ${entry.item}`} onClick={() => {
                  setPendingDeletion(entry);
                  deleteDialog.current?.showModal();
                }}>Remove</button>
              </div>
            </li>;
          })}
        </ul>
      </section>
      <dialog ref={deleteDialog} className={styles.dialog} aria-labelledby="delete-heading" onClose={() => setPendingDeletion(null)}>
        <h2 id="delete-heading">Remove receipt?</h2>
        <p>{pendingDeletion?.item} will be removed from this sample workspace.</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => deleteDialog.current?.close()} autoFocus>Keep receipt</button>
          <button type="button" className={styles.primary} onClick={confirmRemoval}>Remove receipt</button>
        </div>
      </dialog>
    </main>
  );
}
