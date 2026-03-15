Vue.component('app-convert', {
    // define the template for the component:
    template: `
      <div>
        <label>Enter a number from 1 to 99:</label>
        <input v-model.number="numVar" type="number" min="1" max="99" placeholder="Enter number" />
        <p>{{ numVar | num2roman }}</p>
      </div>
    `,
    // define data to be used in the component
    data: function() {
      return {
        numVar: ''  // store user input
      }
    },
    // define filter functions
    filters: {
      num2roman: function(myNum) {
        // if input is empty, return empty string
        if (!myNum) return '';
        // if input is out of range, return message
        if (myNum < 1 || myNum > 99) return 'Out of range';
  
        // define arrays for tens and ones
        const tens = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"];
        const ones = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
  
        const t = Math.floor(myNum / 10);  // tens place
        const o = myNum % 10;              // ones place
  
        return tens[t] + ones[o];          // return Roman numeral
      }
    }
  });
  
  // create Vue root instance and mount it to #app
  new Vue({
    el: '#app'
  });
