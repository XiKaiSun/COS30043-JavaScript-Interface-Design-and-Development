// String test component
var Stringtest = Vue.component('app-stringtest', {
    template: `
    <div>
        <h2 class="mb-4" >String Test App</h2>
        <!-- 3.Input username -->
        <label class="form-label" for="nameInput">Please enter your name:</label>
        <input class="form-control mb-3" type="text" id="nameInput" v-model="strName" placeholder="Type your name here">
        <!-- 4.  Check the name  -->
        <p class="mb-3 text-success" v-if="strName.toLowerCase() == 'xikai sun'"> {{ strName }} is my name, awesome name!</p>
        <p class="mb-3 text-danger" v-else-if="strName && strName.toLowerCase() !== 'xikai sun'">{{ strName }} is not my name!</p>
        <p class="mb-3 text-warning" v-else>Please enter your name!</p>
    </div>
    `,
    data: function () {
        return { strName: '' }
    }

});
// Post test component
var Posttest = Vue.component('app-mypost', {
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
        <h2 class="mb-4" >Post Test App</h2>
        <!-- input field and post button -->
        <label class="form-label mb-3"><strong>Status</strong></label>
        <input class="form-control mb-3" v-model="strStatus" placeholder="Please enter smothing." />
        <button class="btn btn-primary mb-3" @click="add">Post</button>
  
        <!-- status list, rendered with v-for -->
        <div v-for="(post, index) in statPosts" :key="index">
          <p class="mb-3">
            {{ post }}
            <button class="btn btn-danger mb-3" @click="remove(index)">Delete</button>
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
// Paginate component
Vue.component("paginate", VuejsPaginate);
// Student marks test component
var Markstest = Vue.component('app-studentmark', {
    data: function () {
        return {
            studentmarks: studentmarks,
            currentpage: 1,
            perpageData: 3,
        }
    },
    template: `
        <div>
            <h2 class="mb-4" >Student Marks Test App</h2>
            <table class="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Mark</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="student in getData">
                        <td>{{ student.name }}</td>
                        <td>{{ student.mark }}</td>
                    </tr>
                </tbody>
            </table>    
            <paginate
                :page-count="getTotalPages"
                :page-range="5"
                :margin-pages="1"
                :click-handler="changePage"
                :prev-text="'Prev'"
                :next-text="'Next'"
                :container-class="'pagination justify-content-center'"
                :page-class="'page-item'"
                :page-link-class="'page-link'"
                :prev-class="'page-item'"
                :prev-link-class="'page-link'"
                :next-class="'page-item'"
                :next-link-class="'page-link'"
            ></paginate>
        </div>
    `,
    computed: {
        getData() {
            return this.studentmarks.slice((this.currentpage - 1) * this.perpageData, this.currentpage * this.perpageData);
        },
        getTotalPages() {
            return Math.ceil(this.studentmarks.length / this.perpageData);
        },
    },
    methods: {
        changePage(page) {
            this.currentpage = page;
        }
    }
});
// Fetch test component
var Fetchtest = Vue.component('app-fetch-practice', {
    template: `
    <div>
        <table class="table table-striped table-bordered">
            <thead>
                <tr>
                    <th>Code</th>
                    <th>Description</th>
                    <th>cp</th>
                    <th>Type</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="unit in units">
                    <td>{{ unit.code }}</td>
                    <td>{{ unit.desc }}</td>
                    <td>{{ unit.cp }}</td>
                    <td>{{ unit.type }}</td>
                </tr>
            </tbody>
        </table>
    </div>
    `,
    data() {
        return {
            units: [],
        };
    },
    created() {
        this.getUnits(this);
    },
    methods: {
        getUnits(vueComponentInstance) {
            fetch('./9.1_units.json')
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    vueComponentInstance.units = data;
                });
        },
    },

});

// Router
const router = new VueRouter({
    routes: [
        { path: '/stringtest', component: Stringtest },
        { path: '/posts', component: Posttest },
        { path: '/marks', component: Markstest },
        { path: '/fetchtest', component: Fetchtest },
    ],
});

const app = new Vue({
    el: '#app',
    router: router

});