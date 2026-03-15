Vue.component('app-read-json', {
  template: `
    <div> 
      <table class="table table-striped table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
        <tr class="mb-4" v-for="item in message">
          <td>{{ item.id }}</td>
          <td>{{ item.title }}</td>
        </tr>
        </tbody>
      </table>
    </div>
  `,
  data() {
    return {
      message: [],
    }
  },
  methods: {
    getJson(vueComponentInstance) {
      $.getJSON('https://jsonplaceholder.typicode.com/posts', function (data) {
        vueComponentInstance.message = data;
      });
    }
  },

  created() {
    this.getJson(this);
  },
});
const app = new Vue({
  el: '#app',
});