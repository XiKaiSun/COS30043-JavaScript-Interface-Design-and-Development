const data = {
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    streetAddress: '',
    suburb: '',
    postcode: '',
    mobileNumber: '',
    showTerms: false,
    selectedTerms: false,
    submitted: false
};
const methods = {
    // validation functions
    // first name and last name must be letters only
    isFirstNameValid:function() {
        return this.firstName.length > 0 && /^[a-zA-Z]+$/.test(this.firstName);
    },
    // last name must be letters only
    isLastNameValid:function() {
        return this.lastName.length > 0 && /^[a-zA-Z]+$/.test(this.lastName);
    },
    // min 3 characters, max 20 characters
    isUsernameValid:function() {
        return this.username.length >= 3;
    },
    // password must be at least 8 characters long and contain at least one special character
    isPasswordValid:function() {
        return this.password.length >= 8 && /[$%^&*]/.test(this.password);
    },
    // confirm password must be the same as password
    isConfirmPasswordValid:function() {
        return this.confirmPassword.length > 0 && this.confirmPassword === this.password;
    },
    // email must be a valid email address
    isEmailValid:function() {
        return this.email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
    },
    // street address must be between 0 and 40 characters long and contain only letters and numbers
    isStreetAddressValid:function() {
       return this.streetAddress.length === 0 || (this.streetAddress.length <= 40 && /^[a-zA-Z0-9\s]+$/.test(this.streetAddress));
    },
    // suburb must be between 0 and 20 characters long and contain only letters
    isSuburbValid:function() {
        return this.suburb.length === 0 || (this.suburb.length <= 20 && /^[a-zA-Z\s]+$/.test(this.suburb));
    },
    isPostcodeValid:function() {//4 digits only
        return /^[0-9]{4}$/.test(this.postcode);
    },
    isMobileNumberValid:function() {//10 digits only, must start with 04
        return /^04[0-9]{8}$/.test(this.mobileNumber);
    },
    // terms must be accepted
    isTermsValid:function() {
        return this.selectedTerms === true;
    },
    isShowTermsValid:function() {
        return this.showTerms === true;
    },
    isFormValid:function() {
        return this.isFirstNameValid() && this.isLastNameValid() && this.isUsernameValid()
        && this.isPasswordValid() && this.isConfirmPasswordValid() 
        && this.isEmailValid() && this.isStreetAddressValid() && this.isSuburbValid() 
        && this.isPostcodeValid() && this.isMobileNumberValid() && this.isTermsValid();
    },

    register:function() {
        //debugging
        console.log("firstName: " + this.firstName + ", status: " + this.isFirstNameValid() + 
        "\n" + "lastName: " + this.lastName + ", status: " + this.isLastNameValid() + 
        "\n" + "username: " + this.username + ", status: " + this.isUsernameValid() + 
        "\n" + "password: " + this.password + ", status: " + this.isPasswordValid() + 
        "\n" + "confirmPassword: " + this.confirmPassword + ", status: " + this.isConfirmPasswordValid() + 
        "\n" + "email: " + this.email + ", status: " + this.isEmailValid() + 
        "\n" + "streetAddress: " + this.streetAddress + ", status: " + this.isStreetAddressValid() + 
        "\n" + "suburb: " + this.suburb + ", status: " + this.isSuburbValid() + 
        "\n" + "postcode: " + this.postcode + ", status: " + this.isPostcodeValid() + 
        "\n" + "mobileNumber: " + this.mobileNumber + ", status: " + this.isMobileNumberValid() + 
        "\n" + "sterms: " + this.selectedTerms + ", status: " + this.isTermsValid())
        this.submitted = true;
        if (this.isFormValid()) {
        this.$refs.form.submit();
        }else{
            console.log('Form is invalid');
        }
    }
};

new Vue({
    el: '#app',
    data: data,
    methods: methods
});
