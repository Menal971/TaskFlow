import React from 'react';

export function Select({
  label,
  error,
  options = [],
  placeholder,
  className = '',
  wrapperClassName = '',
  ...props
}) {
  return (
    <div className={`space-y-1.5 ${wrapperClassName}`}>
      {label ? (
        <label className="block text-sm font-medium text-slate-700 dark:text-zinc-200">
          {label}
        </label>
      ) : null}

      <select
        className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 ${className}`}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}

        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value;
          const label = typeof option === 'string' ? option : option.label;

          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>

      {error ? (
        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}