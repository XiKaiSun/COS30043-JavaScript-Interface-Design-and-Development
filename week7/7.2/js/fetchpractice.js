Vue.component('app-fetch-practice', {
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
            fetch('./7.2_units.json')
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    vueComponentInstance.units = data;
                });
        },
    },

});


new Vue({
    el: '#app'
});