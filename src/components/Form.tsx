
import React, { useRef } from 'react';
import Swal from 'sweetalert2';

import FirstName from './FirstNameField';
import Phone from './PhoneField';
import LastName from './LastNameField';
import EMail from './EMailField';

interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface FormProps {
  onAdd: (contact: Contact) => void;
  editingContact?: Contact | null;
  onUpdate?: (contact: Contact) => void;
  onCancel?: () => void;
}

export default function Form({
  onAdd,
  editingContact,
  onUpdate,
  onCancel
}: FormProps) {

  const firstNameRef = useRef<any>(null);
  const lastNameRef = useRef<any>(null);
  const emailRef = useRef<any>(null);
  const phoneRef = useRef<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phone = phoneRef.current?.getValue();
    const email = emailRef.current?.getValue();
    const firstName = firstNameRef.current?.getValue();
    const lastName = lastNameRef.current?.getValue();

    const valid =
      phoneRef.current?.getValidity() &&
      emailRef.current?.getValidity() &&
      firstNameRef.current?.getValidity() &&
      lastNameRef.current?.getValidity();

    if (!valid) {
      Swal.fire({
        icon: 'error',
        title: 'Помилка',
        text: 'Будь ласка, виправте помилки у формі',
      });
      return;
    }

    const contact: Contact = {
      id: editingContact ? editingContact.id : Date.now(),
      firstName,
      lastName,
      email,
      phone
    };

    if (editingContact) {
      onUpdate?.(contact);

      Swal.fire({
        icon: 'success',
        title: 'Успішно!',
        text: 'Дані абонента оновлено',
        confirmButtonColor: '#4b9ce2'
      });

    } else {
      onAdd(contact);

      Swal.fire({
        icon: 'success',
        title: 'Успішно!',
        text: 'Абонента додано',
        confirmButtonColor: '#4b9ce2'
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <Phone
        ref={phoneRef}
        value={editingContact?.phone || ""}
      />

      <EMail
        ref={emailRef}
        value={editingContact?.email || ""}
      />

      <FirstName
        ref={firstNameRef}
        value={editingContact?.firstName || ""}
      />

      <LastName
        ref={lastNameRef}
        value={editingContact?.lastName || ""}
      />

      <div style={{ marginTop: 16 }}>

        <button type="submit">
          {editingContact ? 'Зберегти зміни' : 'Надіслати'}
        </button>

        {editingContact && (
          <button
            type="button"
            onClick={onCancel}
            style={{ marginTop: 10 }}
          >
            Скасувати
          </button>
        )}

      </div>

    </form>
  );
}
