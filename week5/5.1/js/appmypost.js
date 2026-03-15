Vue.component('app-mypost', {
    // defining data to be used in the component
    data: function () {
      return {
        statPosts: [],   // store all status messages (array)
        strStatus: ''    // current content of the input box
      }
    },
    // define the template for the component
    template: `
      <div>
        <!-- input field and post button -->
        <label><strong>Status</strong></label>
        <input v-model="strStatus" placeholder="Please enter smothing." />
        <button @click="add">Post</button>
  
        <!-- status list, rendered with v-for -->
        <div v-for="(post, index) in statPosts" :key="index">
          <p>
            {{ post }}
            <button @click="remove(index)">Delete</button>
          </p>
        </div>
      </div>
    `,
    // defining the methods for add and remove status messages
    methods: {
      // add a new status
      add: function () {
        if (this.strStatus.trim() !== '') {
          // insert new status at the beginning of the array (latest on top)
          this.statPosts.unshift(this.strStatus);
          // clear the input box
          this.strStatus = '';
        }
      },
      // delete a status
      remove: function (index) {
        // remove the element at the given index from the array
        this.statPosts.splice(index, 1);
      }
    }
  });
  
  // create Vue root instance, mount it to #app
  new Vue({
    el: "#app"
  });
  