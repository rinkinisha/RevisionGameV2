import { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { toInputDate } from '../../utils/dateHelpers';

const defaultForm = {
  title: '',
  dateLearnerd: toInputDate(),
  notes: '',
};

const TopicForm = ({ initialData = null, onSubmit, onCancel, loading = false }) => {
  const [form, setForm] = useState({ ...defaultForm });

  // Pre-fill form for editing
  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        dateLearnerd: toInputDate(initialData.dateLearnerd),
        notes: initialData.notes || '',
      });
    } else {
      setForm({ ...defaultForm });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: form.title,
      dateLearnerd: form.dateLearnerd,
      notes: form.notes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Topics */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-1.5">
          {initialData ? 'Topic Title' : 'Topics (separate multiple with space, colon, or dash)'} <span className="text-red-400">*</span>
        </label>
        {initialData ? (
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Binary Search Trees"
            className="input-field"
            required
          />
        ) : (
          <textarea
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Arrays Functions - Recursion : Sorting"
            rows={3}
            className="input-field resize-none"
            required
          />
        )}
      </div>

      {/* Date Learned */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-1.5">Date Learned</label>
        <input
          type="date"
          name="dateLearnerd"
          value={form.dateLearnerd}
          onChange={handleChange}
          className="input-field"
          required
        />
      </div>

      {/* Extra Notes */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-1.5">Extra Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Any additional notes, formulas, or key points..."
          rows={4}
          className="input-field resize-none"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" loading={loading} className="flex-1">
          {initialData ? 'Update Topic' : '🚀 Create Topics'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default TopicForm;
