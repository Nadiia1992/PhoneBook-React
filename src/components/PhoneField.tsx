import React, { useState, forwardRef, useImperativeHandle } from 'react';

type Props = { value: string };

export interface PhoneFieldHandle {
  getValue: () => string;
  getValidity: () => boolean;
}


const PhoneField = forwardRef<PhoneFieldHandle, Props>(({ value }, ref) => {
  const validate = (v: string) => v.trim().length >= 9;

  const initialValid = validate(value);
  const [state, setState] = useState({
    value,
    valid: initialValid,
    error: initialValid ? '' : 'Телефон має містити щонайменше 9 символів',
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    const ok = validate(v);
    setState({
      value: v,
      valid: ok,
      error: ok ? '' : 'Телефон має містити щонайменше 9 символів',
    });
  };


  useImperativeHandle(ref, () => ({
    getValue: () => state.value,
    getValidity: () => state.valid,
  }));

  return (
    <div className="field">
      <label>Телефон</label>
      <input
        type="text"
        value={state.value}
        onChange={onChange}
        className={state.valid ? 'valid' : 'invalid'}
      />
      {!state.valid && <div className="error">{state.error}</div>}
    </div>
  );
});

export default PhoneField;