import { useState } from 'react';
import { DEPARTMENTS, STATUSES } from '../constants.js';
import Spinner from './Spinner.jsx';

const toDateInput = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
};

const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email';
  if (!form.department) errors.department = 'Department is required';
  if (!form.designation.trim()) errors.designation = 'Designation is required';
  if (!form.joiningDate) errors.joiningDate = 'Joining date is required';
  return errors;
};

export default function EmployeeForm({ initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    name: initial?.name || '',
    email: initial?.email || '',
    department: initial?.department || '',
    designation: initial?.designation || '',
    status: initial?.status || 'Active',
    joiningDate: toDateInput(initial?.joiningDate) || '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    onSubmit({ ...form, name: form.name.trim(), email: form.email.trim().toLowerCase() });
  };

  const fieldError = (key) =>
    errors[key] ? <p className="mt-1 text-xs text-red-600">{errors[key]}</p> : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="name">Full name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange}
            className={`input ${errors.name ? 'border-red-400' : ''}`} placeholder="Jane Doe" />
          {fieldError('name')}
        </div>

        <div className="sm:col-span-2">
          <label className="label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
            className={`input ${errors.email ? 'border-red-400' : ''}`} placeholder="jane@company.com" />
          {fieldError('email')}
        </div>

        <div>
          <label className="label" htmlFor="department">Department</label>
          <select id="department" name="department" value={form.department} onChange={handleChange}
            className={`input ${errors.department ? 'border-red-400' : ''}`}>
            <option value="">Select…</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          {fieldError('department')}
        </div>

        <div>
          <label className="label" htmlFor="designation">Designation</label>
          <input id="designation" name="designation" value={form.designation} onChange={handleChange}
            className={`input ${errors.designation ? 'border-red-400' : ''}`} placeholder="Software Engineer" />
          {fieldError('designation')}
        </div>

        <div>
          <label className="label" htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange} className="input">
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="joiningDate">Joining date</label>
          <input id="joiningDate" name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange}
            className={`input ${errors.joiningDate ? 'border-red-400' : ''}`} />
          {fieldError('joiningDate')}
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? <Spinner className="h-4 w-4 text-white" /> : initial ? 'Save changes' : 'Create employee'}
        </button>
      </div>
    </form>
  );
}
