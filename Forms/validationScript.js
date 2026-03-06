    // JavaScript code for form validation

    // Initialize input string variable
    let inputString = '';
    // Regular expression pattern for alphanumeric input
    let regex = /^[a-zA-Z0-9]*$/;

    // Retrieve the input field value
    document.getElementById('myForm').addEventListener('submit', function(event) 
    {
        console.log("Clicked Submit");
        let inputString = document.getElementById('inputField').value;
        console.log("input value is " + inputString);
        if (inputString === '') {
            alert('Field is required!');
            event.preventDefault();
        }
        else if (alphaNum(inputString)) {
            alert('Thank you for entering alphanumeric characters. Confirmed!')
        }
    });

    function alphaNum(inputString) {
        // Invalid input: display error message
        if (!regex.test(inputString)) {
            alert('Invalid format! Please enter alphanumeric characters only.');
            event.preventDefault();
            return false;
        }
        else {
            return true;
        }
    }
       