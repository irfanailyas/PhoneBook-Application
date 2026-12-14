
// API URL
const API_URL = "https://jsonplaceholder.typicode.com/users";


// CONTACT ARRAY
let contacts = [];


// GET HTML ELEMENTS
const contactForm = document.getElementById("contactForm");

const tableBody = document.getElementById("contactsTableBody");

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");

const contactIdInput = document.getElementById("contactId");

const formTitle = document.getElementById("formTitle");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");


//  FETCH CONTACTS FROM API

async function fetchContacts() {

    try {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    Loading contacts...
                </td>
            </tr>
        `;

        const response = await fetch(API_URL);

        if (!response.ok) {

            throw new Error("Unable to fetch contacts");

        }

        const data = await response.json();


        // CONVERT API DATA INTO CONTACT OBJECTS

        contacts = data.map(user => {

            const names = user.name.split(" ");

            return {

                id: user.id,

                firstName: names[0],

                lastName: names.slice(1).join(" "),

                phone: user.phone,

                email: user.email

            };

        });


        displayContacts(contacts);

    }

    catch (error) {

        console.error("Error:", error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    Failed to load contacts.
                </td>
            </tr>
        `;

    }

}



//  DISPLAY CONTACTS IN TABLE

function displayContacts(contactList) {

    tableBody.innerHTML = "";


    if (contactList.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 7;

        cell.textContent = "No contacts found.";

        cell.className = "text-center";

        row.appendChild(cell);

        tableBody.appendChild(row);

        return;

    }


    contactList.forEach((contact, index) => {

        const row = document.createElement("tr");


        // CONTACT NUMBER
        const numberCell = document.createElement("td");

        numberCell.textContent = index + 1;


        // FIRST NAME
        const firstNameCell = document.createElement("td");

        firstNameCell.textContent = contact.firstName;


        // LAST NAME
        const lastNameCell = document.createElement("td");

        lastNameCell.textContent = contact.lastName;


        // PHONE
        const phoneCell = document.createElement("td");

        phoneCell.textContent = contact.phone;


        // EMAIL
        const emailCell = document.createElement("td");

        emailCell.textContent = contact.email;


        // EDIT BUTTON
        const editCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "btn btn-warning";

        editButton.dataset.action = "edit";

        editButton.dataset.id = contact.id;

        editCell.appendChild(editButton);


        // DELETE BUTTON
        const deleteCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "btn btn-danger";

        deleteButton.dataset.action = "delete";

        deleteButton.dataset.id = contact.id;

        deleteCell.appendChild(deleteButton);


        // ADD ALL CELLS TO ROW
        row.append(
            numberCell,
            firstNameCell,
            lastNameCell,
            phoneCell,
            emailCell,
            editCell,
            deleteCell
        );


        // ADD ROW TO TABLE
        tableBody.appendChild(row);

    });

}



//  ADD AND UPDATE CONTACTS

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // GET FORM VALUES

    const firstName = firstNameInput.value.trim();

    const lastName = lastNameInput.value.trim();

    const phone = phoneInput.value.trim();

    const email = emailInput.value.trim();

    const contactId = contactIdInput.value;


    // VALIDATION

    if (!firstName || !lastName || !phone) {

        alert("Please fill in all required fields.");

        return;

    }


    const contactData = {

        firstName: firstName,

        lastName: lastName,

        phone: phone,

        email: email

    };


    // CHECK WHETHER ADDING OR EDITING

    if (contactId !== "") {


        // UPDATE CONTACT

        contacts = contacts.map(contact => {

            if (contact.id === Number(contactId)) {

                return {

                    ...contact,

                    ...contactData

                };

            }

            return contact;

        });


        alert("Contact updated successfully!");

    }


    else {


        // ADD NEW CONTACT

        const newContact = {

            id: Date.now(),

            ...contactData

        };


        contacts.push(newContact);


        alert("Contact added successfully!");

    }



    searchContacts();


    
    contactForm.reset();

    resetForm();

});



//  EDIT CONTACT

function editContact(id) {

    const contact = contacts.find(contact => {

        return contact.id === id;

    });


    if (!contact) {

        alert("Contact not found!");

        return;

    }


    // DISPLAY CONTACT DETAILS IN FORM

    firstNameInput.value = contact.firstName;

    lastNameInput.value = contact.lastName;

    phoneInput.value = contact.phone;

    emailInput.value = contact.email;



    contactIdInput.value = contact.id;



    formTitle.textContent = "Update Contact";

    saveButton.textContent = "Update Contact";

    cancelButton.hidden = false;



    contactForm.scrollIntoView({

        behavior: "smooth"

    });

}



// RESET FORM

function resetForm() {

    contactIdInput.value = "";

    formTitle.textContent = "Add New Contact";

    saveButton.textContent = "Save Contact";

    cancelButton.hidden = true;

}



cancelButton.addEventListener("click", function() {

    contactForm.reset();

    resetForm();

});



//  DELETE CONTACT

function deleteContact(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this contact?"
    );


    if (!confirmDelete) {

        return;

    }



    contacts = contacts.filter(contact => {

        return contact.id !== id;

    });


    // UPDATE TABLE

    searchContacts();


    if (Number(contactIdInput.value) === id) {

        contactForm.reset();

        resetForm();

    }


    alert("Contact deleted successfully!");

}



//  EDIT AND DELETE 

tableBody.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");


    if (!button) {

        return;

    }


    const id = Number(button.dataset.id);


    if (button.dataset.action === "edit") {

        editContact(id);

    }


    else if (button.dataset.action === "delete") {

        deleteContact(id);

    }

});



// SEARCH 

function searchContacts() {

    const searchValue = searchInput.value.trim().toLowerCase();


    const filteredContacts = contacts.filter(contact => {

        const firstName = contact.firstName.toLowerCase();

        const lastName = contact.lastName.toLowerCase();

        const phone = contact.phone.toLowerCase();

        const email = contact.email.toLowerCase();


        return (

            firstName.includes(searchValue) ||

            lastName.includes(searchValue) ||

            phone.includes(searchValue) ||

            email.includes(searchValue)

        );

    });


    displayContacts(filteredContacts);

}




searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    searchContacts();

});

searchInput.addEventListener("input", function() {

    searchContacts();

});



// 9. LOAD CONTACTS WHEN PAGE OPENS

fetchContacts();
