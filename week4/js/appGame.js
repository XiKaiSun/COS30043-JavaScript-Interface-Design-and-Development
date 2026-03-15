new Vue({
    el: '#app',
    data: {
        targetNumber: null,
        guess: null,
        message: 'Start guessing'
    },
    created() {
        this.generateNumber();
    },
    methods: {
        // Generate a random number between 1 and 100
        generateNumber() {
            this.targetNumber = Math.floor(Math.random() * 100) + 1; // 1-100
        },
        // check if the guess is a valid number between 1 and 100
        checkGuess() {
            if(isNaN(this.guess) || this.guess < 1 || this.guess > 100){
                this.message = 'Please enter a valid number between 1 and 100';
            }else if(this.guess < this.targetNumber) {
                this.message = 'Guess higher';
            } else if (this.guess > this.targetNumber) {
                this.message = 'Guess lower';
            } else {
                this.message = 'You got it!';
            }
        },
        // give up and show the target number
        giveUp() {
            this.message = 'The number was ' + this.targetNumber;
        },
        // Start again and reset
        startOver() {
            this.guess = null;
            this.generateNumber();
            this.message = 'Start guessing';
        }
    }
});
