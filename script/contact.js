const $ = (id) => {
    return document.getElementById(id);


}

let local_storage_array = JSON.parse(localStorage.getItem('contact_details')) || [];


let validationInput = (fullName, number, company) => {
    console.log(number);
    
    if (fullName.trim().length <= 2) {
        $("input-add-name").classList.add("error")
        $("input-add-name").classList.remove("form-input")

        // console.log('check');
        return 0;
    } else {
        $("input-add-name").classList.add("error-remove")
        // console.log('check');
    }
    console.log(number.trim().length);
    
    if (number.trim().length != 10) {
        $("input-add-phone").classList.add("error")
        $("input-add-phone").classList.remove("form-input")

        console.log('check error');
        return 0;
    } else {
        $("input-add-phone").classList.add("error-remove")
        console.log('check number');
    }
    if (company.trim().length <= 2) {
        $("input-add-company").classList.add("error")
        $("input-add-company").classList.remove("form-input")

        // console.log('check');
        return 0;
    } else {
        $("input-add-company").classList.add("error-remove")
        console.log('check');
    }

    
}


const formHandle = (e) => {
    e.preventDefault();
    console.log('value added');
    let fullName = $('input-add-name').value;
    let number = $('input-add-phone').value;
    let email = $('input-add-email').value;
    let proffesion = $('input-add-category').value;
    let company = $('input-add-company').value;


    let validate = validationInput(fullName, number, company);

    if (validate == 0) {
        return;
    }
    // console.log("validation done");

    let object_data = {
        id: Date.now(),
        fav: false,
        fullName,
        number,
        email,
        proffesion,
        company
    }

    local_storage_array.push(object_data);

    localStorage.setItem('contact_details', JSON.stringify(local_storage_array));

    $('form').reset();
}

// form.addEventListener("submit",(e)=>{
//     e.preventDefault();
// })

$('form').addEventListener('submit', formHandle)


