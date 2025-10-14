const API_URL = 'http://www.raydelto.org/agenda.php';

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    loadContacts();
    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
}

async function loadContacts() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) throw new Error('Error al cargar contactos');
        
        const contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        console.error('Error:', error);
        showMessage('error', 'Error al cargar los contactos');
    }
}

function displayContacts(contacts) {
    const contactsList = document.getElementById('contactsList');
    
    if (!contacts || contacts.length === 0) {
        contactsList.innerHTML = '<div class="empty">No hay contactos guardados</div>';
        return;
    }
    
    contactsList.innerHTML = contacts
        .map(contact => createContactCard(contact))
        .join('');
}

function createContactCard(contact) {
    return `
        <div class="contact-card">
            <h3>${contact.nombre} ${contact.apellido}</h3>
            <p><strong>📞</strong> ${contact.telefono}</p>
        </div>
    `;
}

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = getFormData(event.target);
    
    if (!validateFormData(formData)) {
        alert('Por favor complete todos los campos');
        return;
    }
    
    await saveContact(formData, event.target);
}

function getFormData(form) {
    return {
        nombre: form.nombre.value.trim(),
        apellido: form.apellido.value.trim(),
        telefono: form.telefono.value.trim()
    };
}

function validateFormData(data) {
    return data.nombre && data.apellido && data.telefono;
}

async function saveContact(data, form) {
    try {
        console.log('Enviando contacto:', data);
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        console.log('Respuesta del servidor:', response.status);
        
        const result = await response.text();
        console.log('Contenido de respuesta:', result);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${result}`);
        }
        
        form.reset();
        
        setTimeout(() => {
            loadContacts();
        }, 500);
        
        alert('✓ Contacto guardado exitosamente');
    } catch (error) {
        console.error('Error completo:', error);
        alert('✗ Error al guardar el contacto: ' + error.message);
    }
}

function showMessage(type, message) {
    const contactsList = document.getElementById('contactsList');
    contactsList.innerHTML = `<div class="${type}">${message}</div>`;
}
