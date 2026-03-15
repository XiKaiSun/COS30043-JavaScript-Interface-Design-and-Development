var studentmarks =
    [{ name: "name1", "mark": 90 },
    { name: "name2", "mark": 80 },
    { name: "name3", "mark": 78 },
    { name: "name4", "mark": 84 },
    { name: "name5", "mark": 92 },
    { name: "name6", "mark": 88 },
    { name: "name7", "mark": 76 },
    { name: "name8", "mark": 82 },
    { name: "name9", "mark": 94 },
    { name: "name10", "mark": 86 },
    { name: "name11", "mark": 74 },
    { name: "name12", "mark": 80 },
    { name: "name13", "mark": 96 },
    { name: "name14", "mark": 84 },
    { name: "name15", "mark": 90 },
    { name: "name16", "mark": 82 },
    { name: "name17", "mark": 78 },
    { name: "name18", "mark": 86 },
    { name: "name19", "mark": 92 },
    { name: "name20", "mark": 80 },
    { name: "name21", "mark": 76 },
    { name: "name22", "mark": 84 },
    { name: "name23", "mark": 90 },
    { name: "name24", "mark": 82 },
    { name: "name25", "mark": 78 },
    { name: "name26", "mark": 86 }
    ];
Vue.component("paginate", VuejsPaginate);

Vue.component('app-studentmark', {
    data: function () {
        return {
            studentmarks: studentmarks,
            currentpage: 1,
            perpageData: 3,
        }
    },
    template: `
        <div>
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
new Vue({
    el: '#app'
});