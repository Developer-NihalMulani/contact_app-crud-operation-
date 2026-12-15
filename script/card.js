let contacts = JSON.parse(localStorage.getItem('contact_details')) || [];
console.log(contacts);

const all_contacts = (allContacts) => {
  let str = '';
  allContacts.forEach((contacts) => {
    str += `
   <article class="contact-card" data-category="Technology" data-favourite="true" data-id="${contacts.id}">
              <div class="card-top">
                <div class="avatar-initials" style="--avatar-bg: #4F46E5;">${contacts.fullName[0]}${contacts.fullName[1]}</div>
                <div class="card-identity">
                  <div class="card-name-row">
                    <h3 class="card-full-name">${contacts.fullName}</h3>
                  </div>
                  <div class="card-title-company">
                    conpany: <span class="card-company">${contacts.company}</span>
                  </div>
                </div>
                <!-- Favourite Star Checkbox -->
                <input type="checkbox" id="fav-contact-1" class="star-toggle-input sr-only" checked>
                <label for="fav-contact-1" id="fav-btn" class="yellow" title="Toggle favourite"
                  aria-label="Favourite Aarav Sharma">
                  <svg viewBox="0 0 24 24">
                    ${contacts.fav? `<i class="fa-solid fa-star"></i>`:`<i class="fa-regular fa-star"></i>`}
                  </svg>
                </label>
              </div>

              <div class="card-tags-row">
                <span class="category-badge category-badge--Technology"><span class="category-dot"></span>
                  ${contacts.proffesion}</span>
              </div>

              <div class="card-channels">
                <!-- Phone with Select-All & Direct Call -->
                <div class="channel-row">
                  <div class="channel-label-box">
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
                      </path>
                    </svg>
                    <span class="channel-value user-select-all" title="Click to select all & copy">+91 ${contacts.number}</span>
                  </div>
                  <a href="tel:+919876543210" class="channel-action-btn btn-tel" aria-label="Call Aarav Sharma">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                      stroke-width="2.2">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
                      </path>
                    </svg>
                    <span>Call</span>
                  </a>
                </div>
                <!-- Email with Direct Mailto -->
                <div class="channel-row">
                  <div class="channel-label-box">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <span class="channel-value user-select-all"
                      title="Click to select all & copy">${contacts.email}</span>
                  </div>
                  <a href="mailto:aarav.sharma@aethercloud.in" class="channel-action-btn btn-mail"
                    aria-label="Email Aarav Sharma">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                      stroke-width="2.2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <span>Email</span>
                  </a>
                </div>
              </div>

              <div class="card-footer-actions">
                <button type="button" class="card-action-icon-btn" id="card-edit-btn" popovertarget="edit-contact-modal"
                  aria-label="Edit Aarav Sharma">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  <span>Edit</span>
                </button>
                <button type="button" class="card-action-icon-btn card-action-icon-btn--delete "
                  popovertarget="delete-confirm-popover" aria-label="Delete Aarav Sharma">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Delete</span>
                </button>
              </div>
            </article>
  `
  });

  return str;

}
$("contacts-grid").innerHTML = all_contacts(contacts);

// deleting part
let deleteId = null;


$("contacts-grid").addEventListener('click', (e) => {
  contacts = JSON.parse(localStorage.getItem('contact_details')) || [];

  let deleteBtn = e.target.closest('.card-action-icon-btn');

  if (!deleteBtn) {
    return;
  }


  deleteId = deleteBtn.closest('.contact-card').dataset.id;
  // console.log(deleteId);
  if (!deleteId) return;


});

let delete_cancel = $('confirmation-cancel-btn');
let delete_approve = $('confirmation-approve-btn');
// console.log(delete_cancel);

delete_cancel.addEventListener('click', (e) => {
  deleteId = null;
});

delete_approve.addEventListener('click', (item) => {
  let up_contact = contacts.filter((e) => {
    return e.id != deleteId;


  });
  localStorage.setItem('contact_details', JSON.stringify(up_contact));

  all_contacts(up_contact)

  deleteId = null;

});


//editing part
let editId;
let editIndex;
$("contacts-grid").addEventListener('click', (e) => {
  let editBtn = e.target.closest('.card-action-icon-btn');

  if (!editBtn) {
    return;
  }



  editId = editBtn.closest('.contact-card').dataset.id;
  console.log(editId);

  //loop -> 
  let editContact = contacts.filter(contact => {


    return contact.id == editId;

  });
  editIndex = contacts.findIndex(contact => {


    return contact.id == editId;

  });

  $('edit-name').innerHTML = editContact[0].fullName;
  // console.log(editContact);
  $('input-edit-name').value = editContact[0].fullName;
  $('input-edit-phone').value = editContact[0].number;
  $('input-edit-email').value = editContact[0].email;
  $('input-edit-category').value = editContact[0].proffesion;
  $('input-edit-company').value = editContact[0].company;

  if (!editId) return;
  console.log(editContact);
})





let edit_cancel = $('cancel-edit');
let edit_approve = $('approve-edit');

edit_cancel.addEventListener('click', () => {
  editId = null;
})
edit_approve.addEventListener('click', () => {
  let fullName = $('input-edit-name').value;
  let number = $('input-edit-phone').value;
  let email = $('input-edit-email').value;
  let proffesion = $('input-edit-category').value;
  let company = $('input-edit-company').value;

  let object_data = {
    id: editId,
    fullName,
    number,
    email,
    proffesion,
    company
  }

  contacts[editIndex] = object_data;

  console.log(contacts[editIndex] = object_data);



  // local_storage_array.push(object_data);

  localStorage.setItem('contact_details', JSON.stringify(contacts));
  all_contacts(contacts)
})

let search_btn = $("contacts-search");
let keyword;
let searched_contacts;
search_btn.addEventListener('input', (e) => {
  keyword = e.target.value;
  console.log(keyword);
  console.log(contacts)

  searched_contacts = contacts.filter((contact) => {
    console.log(contact.fullName.toLowerCase().trim().includes(keyword.toLowerCase().trim()));
    return contact.fullName.toLowerCase().includes(keyword.toLowerCase());
  })
  console.log(searched_contacts);

  all_contacts(searched_contacts)
})


//fav part

let favid;
let fav_contact_array = JSON.parse(localStorage.getItem('fav-contacts')) || [];
$("contacts-grid").addEventListener('click', (e) => {

  

  let favbtn = e.target.closest('#fav-btn');

  if (!favbtn) {
    return;
  }


  favid = favbtn.closest('.contact-card').dataset.id;
  if (!favid) return;

  let contact_index = contacts.findIndex((e) => {
    return e.id == favid;
  })

  let fav_index = fav_contact_array.findIndex((e) => {
    return e.id == favid
  })
  console.log(fav_index);


  

  if (fav_index != -1) {
    fav_contact_array = fav_contact_array.filter((a) => {
      return a.id != favid;
    })
    console.log(fav_contact_array);

    contacts[contact_index].fav = false;
    localStorage.setItem('contact_details', JSON.stringify(contacts))
    localStorage.setItem('fav-contacts', JSON.stringify(fav_contact_array))
  } else {
    contacts[contact_index].fav = true;
    fav_contact_array.push(contacts[contact_index])
    localStorage.setItem('contact_details', JSON.stringify(contacts))
    localStorage.setItem('fav-contacts', JSON.stringify(fav_contact_array))
    return;
  }

  
  
});
$("fav-storage").innerHTML = all_contacts(fav_contact_array);
console.log($("fav-storage"));