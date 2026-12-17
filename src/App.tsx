
import { useState } from 'react';
import Swal from 'sweetalert2';

import Form from './components/Form';
import Search from './components/SearchComponent';
import EditButton from './components/EditButton';
import DeleteButton from './components/DeleteButton';

import "./App.css";

interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export default function App() {

 
  const [contacts, setContacts] = useState<Contact[]>([]);


  const [search, setSearch] = useState("");


  const [editingContact, setEditingContact] =
    useState<Contact | null>(null);


  const addContact = (contact: Contact) => {
    setContacts((prev) => [...prev, contact]);
  };

  const deleteContact = (id: number) => {
    setContacts((prev) =>
      prev.filter((contact) => contact.id !== id)
    );

    if (editingContact?.id === id) {
      setEditingContact(null);
    }
  };


  const editContact = (contact: Contact) => {
    setEditingContact(contact);
  };


  const updateContact = (updatedContact: Contact) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === updatedContact.id
          ? updatedContact
          : contact
      )
    );

    setEditingContact(null);
  };


  const saveContacts = () => {
    try {
      localStorage.setItem(
        'contacts',
        JSON.stringify(contacts)
      );

      Swal.fire({
        icon: 'success',
        title: 'Збережено!',
        text: 'Телефонну книгу збережено',
        confirmButtonColor: '#4b9ce2'
      });

    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Помилка!',
        text: 'Не вдалося зберегти контакти',
      });
    }
  };

  const loadContacts = () => {
    try {
      const saved = localStorage.getItem('contacts');

      if (saved === null) {
        Swal.fire({
          icon: 'info',
          title: 'Порожньо',
          text: 'Збережених контактів немає',
        });

        return;
      }

      const parsed = JSON.parse(saved);

      if (
        !Array.isArray(parsed) ||
        !parsed.every((contact) =>
          contact &&
          typeof contact.id === 'number' &&
          typeof contact.firstName === 'string' &&
          typeof contact.lastName === 'string' &&
          typeof contact.email === 'string' &&
          typeof contact.phone === 'string'
        )
      ) {
        throw new Error('Некоректні дані');
      }

      setContacts(parsed);
      setEditingContact(null);

      Swal.fire({
        icon: 'success',
        title: 'Завантажено!',
        text: 'Телефонну книгу завантажено',
        confirmButtonColor: '#4b9ce2'
      });

    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Помилка!',
        text: 'Не вдалося завантажити контакти',
      });
    }
  };

 
  const filteredContacts = contacts.filter((contact) =>
    contact.lastName
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <div className="main-container">

      <div className="toolbar">

  <Search
    search={search}
    setSearch={setSearch}
  />

  <div className="storage-buttons">

    <button onClick={saveContacts}>
      Save
    </button>

    <button onClick={loadContacts}>
      Load
    </button>

  </div>

</div>

      <div className="container">

  
        <div className="card">

          <div className="separator" />

          <Form
            key={editingContact?.id ?? 'new'}
            onAdd={addContact}
            editingContact={editingContact}
            onUpdate={updateContact}
            onCancel={() => setEditingContact(null)}
          />

        </div>

    
        <div className="contact-list">

          <h2>Телефонна книга ({filteredContacts.length})</h2>

          {filteredContacts.length === 0 ? (

            <p>Абонентів не знайдено.</p>

          ) : (

            filteredContacts.map((contact) => (

              <div className="contact-item" key={contact.id}>

                <h3>
                  {contact.firstName} {contact.lastName}
                </h3>

                <p>
                  Телефон: {contact.phone}
                </p>

                <p>
                  Email: {contact.email}
                </p>

                {/* Кнопки действий */}
                <div className="contact-actions">

                  <EditButton
                    onEdit={() => editContact(contact)}
                  />

                  <DeleteButton
                    onDelete={() => deleteContact(contact.id)}
                  />

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}
