Vue.component("paginate", VuejsPaginate);

Vue.component('app-studentmark', {
    data: function () {
        return {
            currentpage: 1,
            perpageData: 5,
            units: [],
        }
    },
    created() {
        this.getUnits(this);
    },
    template: `
        <div>
            <table class="table table-striped table-bordered">
            <caption class="caption-top text-center">Units</caption>
                <thead>
                    <tr>
                        <th id="code" scope="col">Code</th>
                        <th id="description" scope="col">Description</th>
                        <th id="credit-points" scope="col">Credit Points</th>
                        <th id="type" scope="col">Type</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="student in getData">
                        <td headers="code">{{ student.code }}</td>
                        <td headers="description">{{ student.desc }}</td>
                        <td headers="credit-points">{{ student.cp }}</td>
                        <td headers="type">{{ student.type }}</td>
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
            return this.units.slice((this.currentpage - 1) * this.perpageData, this.currentpage * this.perpageData);
        },
        getTotalPages() {
            return Math.ceil(this.units.length / this.perpageData);
        },
    },
    methods: {
        getUnits(vueComponentInstance) {
            fetch('./8.2_units.json')
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    vueComponentInstance.units = data;
                });
        },
        changePage(page) {
            this.currentpage = page;
        }
    }
});
new Vue({
    el: '#app'
});