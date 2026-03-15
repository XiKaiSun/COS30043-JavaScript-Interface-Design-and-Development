// Component to show unit details
var Unit = {
  template: `
    <div v-if="filteredUnit">
      <h2>More detail</h2>
      <p><strong>Code:</strong> {{ filteredUnit.code }}</p>
      <p><strong>Name:</strong> {{ filteredUnit.name }}</p>
      <p><strong>Credit:</strong> {{ filteredUnit.credit }}</p>
      <p><strong>Type:</strong> {{ filteredUnit.type }}</p>
    </div>
    <div v-else>
      <p>Unit not found.</p>
    </div>
  `,
  data: function () {
    return { units: units }
  },
  computed: {
    filteredUnit: function () {
      var id = this.$route.params.id;
      return this.units.find(function (u) { return u.code === id; });
    }
  }
};

// Define router
var router = new VueRouter({
  routes: [
    { path: '/unit/:id', component: Unit }
  ]
});

// Component for displaying the lookup table
Vue.component('app-lookup2', {
  data: function () {
    return { units: units }
  },
  template:
    `
    <div class="table-responsive">
      <h2>Unit information system</h2>
      <table class="table table-striped table-hover">
        <thead class="table-dark">
          <tr>
            <th>Unit code</th>
            <th>Unit name</th>
            <th>More information</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="unit in units" :key="unit.code">
            <td>{{ unit.code }}</td>
            <td>{{ unit.name }}</td>
            <td>
              <router-link :to="'/unit/' + unit.code">Show details</router-link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `

});

// Create Vue instance
new Vue({
  el: '#app',
  router: router
});
