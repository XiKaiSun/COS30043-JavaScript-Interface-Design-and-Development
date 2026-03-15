// Login page component
var Loginpage = Vue.component('app-loginpage', {
    template: `
    <div>
        <h2 class="mb-4" >Login Page</h2>
        <form>
            <div class="mb-3">
                <label for="username" class="form-label">Username: <strong class="text-danger">is ({{ username }})</strong></label>
                <input type="text" class="form-control" id="username" v-model="inputUsername">
            </div>
            <div class="mb-3">
                <label for="password" class="form-label">Password: <strong class="text-danger">is ({{ password }})</strong></label>
                <input type="password" class="form-control" id="password" v-model="inputPassword">
            </div>
        </form>
        <button class="btn btn-primary" @click="login">Login</button>
        <p class="text-success" v-if="isLogin === true">Login successful</p>
        <p class="text-danger" v-else-if="isLogin === false">Login failed</p>
    </div>
    `,
    data: function () {
        return {
            inputUsername: '',
            inputPassword: '',
            username: 'xikai',
            password: '123456',
            isLogin: '',

        }
    },
    methods: {
        login: function () {
            var self = this;
            fetch('./api/api_user.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: self.inputUsername,
                    password: self.inputPassword
                })
            })
                .then(function (response) {
                    console.log('Response status:', response.status);
                    return response.text();
                })
                .then(function (text) {
                    console.log('Response text:', text);
                    try {
                        return JSON.parse(text);
                    } catch (e) {
                        throw new Error('Invalid JSON response: ' + text.substring(0, 200));
                    }
                })
                .then(function (data) {
                    if (data && data.id) {
                        self.isLogin = true;
                        self.$router.push('/dashboard');
                    } else {
                        self.isLogin = false;
                    }
                })
                .catch(function (err) {
                    console.error(err);
                    self.isLogin = false;
                });
        }
    }
});
// Paginate component
Vue.component("paginate", VuejsPaginate);
var ViewUnits = Vue.component('view-units', {
    props: ['units', 'currentpage', 'perpageData'],
    template: `
        <div>
            <h2 class="mb-4">View all units</h2>
            <table class="table table-striped table-bordered">
                <caption class="caption-top text-center">All Units</caption>
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Description</th>
                        <th>Credit Points</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="unit in getData">
                        <td>{{ unit.code }}</td>
                        <td>{{ unit.desc }}</td>
                        <td>{{ unit.cp }}</td>
                        <td>{{ unit.type }}</td>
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
        changePage(page) {
            this.$emit('page-changed', page);
        }
    }
});
// Add unit component
var AddUnit = Vue.component('add-unit', {
    props: ['units'],
    data: function() {
        return {
            addUnitData: {
                code: '',
                description: '',
                cp: '',
                type: '',
            },
            isAdded: ''
        }
    },
    template: `
        <div>
            <h2 class="mb-4">Add</h2>
            <form>
                <div class="mb-3">
                    <label for="code" class="form-label">Code</label>
                    <input type="text" class="form-control" id="code" v-model="addUnitData.code">
                    <p class="text-danger" v-if="addUnitData.code !== '' && !isUnitCodeValid(addUnitData.code)">Invalid code</p>
                    <p class="text-danger" v-if="addUnitData.code !== '' && isUnitCodeExist(addUnitData.code)">Unit code already exists</p>
                    <p class="text-success" v-else-if="addUnitData.code !== '' && isUnitCodeValid(addUnitData.code)">Valid code</p>
                </div>
                <div class="mb-3">
                    <label for="description" class="form-label">Description</label>
                    <input type="text" class="form-control" id="description" v-model="addUnitData.description">
                    <p class="text-danger" v-if="addUnitData.description !== '' && !isUnitDescriptionValid(addUnitData.description)">Invalid description</p>
                    <p class="text-success" v-if="addUnitData.description !== '' && isUnitDescriptionValid(addUnitData.description)">Valid description</p>
                </div>
                <div class="mb-3">
                    <label for="cp" class="form-label">Credit Points</label>
                    <input type="number" class="form-control" id="cp" v-model="addUnitData.cp">
                    <p class="text-danger" v-if="addUnitData.cp !== '' && !isUnitCPValid(addUnitData.cp)">Invalid credit points</p>
                    <p class="text-success" v-if="addUnitData.cp !== '' && isUnitCPValid(addUnitData.cp)">Valid credit points</p>
                </div>
                <div class="mb-3">
                    <label for="type" class="form-label">Type</label>
                    <input type="text" class="form-control" id="type" v-model="addUnitData.type">
                    <p class="text-danger" v-if="addUnitData.type !== '' && !isUnitTypeValid(addUnitData.type)">Invalid type</p>
                    <p class="text-success" v-if="addUnitData.type !== '' && isUnitTypeValid(addUnitData.type)">Valid type</p>
                </div>
                <div class="mb-3 d-flex">
                    <button class="btn btn-primary mb-3" @click="addUnit">Add</button>
                    <button class="btn btn-secondary mb-3" type="reset">Reset</button>
                </div>
                <p class="text-success" v-if="isAdded === true">Unit added successfully</p>
                <p class="text-danger" v-else-if="isAdded === false">Unit added failed</p>
            </form>
        </div>
    `,
    methods: {
        addUnitToDB(unit) {
            const dbUnit = {
                code: unit.code,
                desc: unit.description,
                cp: unit.cp,
                type: unit.type
            };
            fetch('./api/api_unit.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dbUnit)
            }).then(function (response) {
                return response.json();
            }).then(function (data) {
                console.log(data);
            });
        },
        isUnitCodeValid(code) {
            return /^[A-Z]{3,4}[0-9]{4,5}$/.test(code);
        },
        isUnitDescriptionValid(desc) {
            return desc.length > 0 && desc.length <= 100 && /^[a-zA-Z0-9\s.,'-]+$/.test(desc);
        },
        isUnitCPValid(cp) {
            return !isNaN(cp) && cp > 0 && cp <= 25;
        },
        isUnitTypeValid(type) {
            return type.length > 0;
        },
        isFormValid(code, desc, cp, type) {
            return this.isUnitCodeValid(code) && this.isUnitDescriptionValid(desc)
                && this.isUnitCPValid(cp) && this.isUnitTypeValid(type)
        },
        isUnitCodeExist(code) {
            for (unit of this.units) {
                if (unit.code === code) {
                    return true;
                }
            }
        },
        addUnit() {
            if (this.isFormValid(this.addUnitData.code, this.addUnitData.description, this.addUnitData.cp, this.addUnitData.type)
                && !this.isUnitCodeExist(this.addUnitData.code)) {
                const newUnit = {
                    code: this.addUnitData.code,
                    desc: this.addUnitData.description,
                    cp: this.addUnitData.cp,
                    type: this.addUnitData.type
                };
                this.$emit('unit-added', newUnit);
                this.addUnitToDB(this.addUnitData);
                this.isAdded = true;
            } else {
                this.isAdded = false;
            }
            this.addUnitData.code = '';
            this.addUnitData.description = '';
            this.addUnitData.cp = '';
            this.addUnitData.type = '';
        }
    }
});
// Edit unit component
var EditUnit = Vue.component('edit-unit', {
    props: ['units'],
    data: function() {
        return {
            editUnitData: {
                code: '',
                description: '',
                cp: '',
                type: '',
            },
            isEdited: ''
        }
    },
    template: `
        <div>
            <h2 class="mb-4">Edit</h2>
            <form>
                <div class="mb-3">
                    <label for="code" class="form-label">Code</label>
                    <input type="text" class="form-control" id="code" v-model="editUnitData.code">
                    <p class="text-danger" v-if="editUnitData.code !== '' && !isUnitCodeValid(editUnitData.code)">Invalid code</p>
                    <p class="text-success" v-if="editUnitData.code !== '' && isUnitCodeValid(editUnitData.code)">Valid code</p>
                </div>
                <div class="mb-3">
                    <label for="description" class="form-label">Description</label>
                    <input type="text" class="form-control" id="description" v-model="editUnitData.description">
                    <p class="text-danger" v-if="editUnitData.description !== '' && !isUnitDescriptionValid(editUnitData.description)">Invalid description</p>
                    <p class="text-success" v-if="editUnitData.description !== '' && isUnitDescriptionValid(editUnitData.description)">Valid description</p>
                </div>
                <div class="mb-3">
                    <label for="cp" class="form-label">Credit Points</label>
                    <input type="number" class="form-control" id="cp" v-model="editUnitData.cp">
                    <p class="text-danger" v-if="editUnitData.cp !== '' && !isUnitCPValid(editUnitData.cp)">Invalid credit points</p>
                    <p class="text-success" v-if="editUnitData.cp !== '' && isUnitCPValid(editUnitData.cp)">Valid credit points</p>
                </div>
                <div class="mb-3">
                    <label for="type" class="form-label">Type</label>
                    <input type="text" class="form-control" id="type" v-model="editUnitData.type">
                    <p class="text-danger" v-if="editUnitData.type !== '' && !isUnitTypeValid(editUnitData.type)">Invalid type</p>
                    <p class="text-success" v-if="editUnitData.type !== '' && isUnitTypeValid(editUnitData.type)">Valid type</p>
                </div>
                <div class="mb-3 d-flex">
                    <button class="btn btn-primary mb-3" @click="editUnit">Edit</button>
                    <button class="btn btn-secondary mb-3" type="reset">Reset</button>
                </div>
            </form>
            <div class="mb-3">
                <p class="text-success" v-if="isEdited === true">Unit edited successfully</p>
                <p class="text-danger" v-else-if="isEdited === false">Unit not found</p>
            </div>
        </div>
    `,
    methods: {
        editUnitToDB(unit) {
            const dbUnit = {
                code: unit.code,
                desc: unit.description,
                cp: unit.cp,
                type: unit.type
            };
            fetch('./api/api_unit.php/code/' + unit.code, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dbUnit)
            }).then(function (response) {
                return response.json();
            }).then(function (data) {
                console.log(data);
            });
        },
        isUnitCodeValid(code) {
            return /^[A-Z]{3,4}[0-9]{4,5}$/.test(code);
        },
        isUnitDescriptionValid(desc) {
            return desc.length > 0 && desc.length <= 100 && /^[a-zA-Z0-9\s.,'-]+$/.test(desc);
        },
        isUnitCPValid(cp) {
            return !isNaN(cp) && cp > 0 && cp <= 25;
        },
        isUnitTypeValid(type) {
            return type.length > 0;
        },
        isFormValid(code, desc, cp, type) {
            return this.isUnitCodeValid(code) && this.isUnitDescriptionValid(desc)
                && this.isUnitCPValid(cp) && this.isUnitTypeValid(type)
        },
        isUnitCodeExist(code) {
            for (unit of this.units) {
                if (unit.code === code) {
                    return true;
                }
            }
        },
        editUnit() {
            if (this.isFormValid(this.editUnitData.code, this.editUnitData.description, this.editUnitData.cp, this.editUnitData.type)
                && this.isUnitCodeExist(this.editUnitData.code)) {
                const updatedUnit = {
                    code: this.editUnitData.code,
                    desc: this.editUnitData.description,
                    cp: this.editUnitData.cp,
                    type: this.editUnitData.type
                };
                this.$emit('unit-edited', updatedUnit);
                this.editUnitToDB(this.editUnitData);
                this.isEdited = true;
            } else {
                this.isEdited = false;
            }
            this.editUnitData.code = '';
            this.editUnitData.description = '';
            this.editUnitData.cp = '';
            this.editUnitData.type = '';
        }
    }
});
// Delete unit component
var DeleteUnit = Vue.component('delete-unit', {
    props: ['units'],
    data: function() {
        return {
            deleteUnitData: {
                code: '',
            },
            isDeleted: ''
        }
    },
    template: `
        <div>
            <h2 class="mb-4">Delete</h2>
            <form>
                <div class="mb-3">
                    <label for="code" class="form-label">Code</label>
                    <input type="text" class="form-control" id="code" v-model="deleteUnitData.code">
                </div>
                <div class="mb-3 d-flex">
                    <button class="btn btn-primary mb-3" @click="deleteUnit">Delete</button>
                    <button class="btn btn-secondary mb-3" type="reset">Reset</button>
                </div>
                <p class="text-success" v-if="isDeleted === true">Unit deleted successfully</p>
                <p class="text-danger" v-if="isDeleted === false">Unit not found</p>
            </form>
        </div>
    `,
    methods: {
        deleteUnitToDB(unit) {
            fetch('./api/api_unit.php/code/' + unit.code, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(unit)
            }).then(function (response) {
                return response.json();
            }).then(function (data) {
                console.log(data);
            });
        },
        isUnitCodeValid(code) {
            return /^[A-Z]{3,4}[0-9]{4,5}$/.test(code);
        },
        isUnitCodeExist(code) {
            for (unit of this.units) {
                if (unit.code === code) {
                    return true;
                }
            }
        },
        deleteUnit() {
            if (this.isUnitCodeValid(this.deleteUnitData.code) && this.isUnitCodeExist(this.deleteUnitData.code)) {
                this.$emit('unit-deleted', this.deleteUnitData.code);
                this.deleteUnitToDB(this.deleteUnitData);
                this.isDeleted = true;
            } else {
                this.isDeleted = false;
            }
        }
    }
});
// Dashboard component
var Dashboard = Vue.component('app-dashboard', {
    data: function () {
        return {
            units: [],
            currentpage: 1,
            perpageData: 5,
            crudEnum: {
                view: 'view',
                add: 'add',
                edit: 'edit',
                delete: 'delete',
            },
            crud: null,
        }
    },
    template: `
        <div>
            <h2 class="mb-4">Dashboard</h2>
            <nav class="nav nav-tabs mb-3">
                <button class="nav-link" @click="crud = crudEnum.view">View</button>
                <button class="nav-link" @click="crud = crudEnum.add">Add</button>
                <button class="nav-link" @click="crud = crudEnum.edit">Edit</button>
                <button class="nav-link" @click="crud = crudEnum.delete">Delete</button>
            </nav>

            <view-units v-if="crud === crudEnum.view" 
                       :units="units" 
                       :currentpage="currentpage" 
                       :perpageData="perpageData"
                       @page-changed="changePage"></view-units>
            
            <add-unit v-if="crud === crudEnum.add" 
                     :units="units"
                     @unit-added="onUnitAdded"></add-unit>
            
            <edit-unit v-if="crud === crudEnum.edit" 
                      :units="units"
                      @unit-edited="onUnitEdited"></edit-unit>
            
            <delete-unit v-if="crud === crudEnum.delete" 
                        :units="units"
                        @unit-deleted="onUnitDeleted"></delete-unit>
        </div>
    `,
    created() {
        this.crud = this.crudEnum.view;
        this.fetchUnits();
    },
    methods: {
        fetchUnits() {
            var self = this;
            fetch('./api/api_unit.php')
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    self.units = data;
                });
        },
        changePage(page) {
            this.currentpage = page;
        },
        onUnitAdded(newUnit) {
            this.units.push(newUnit);
        },
        onUnitEdited(updatedUnit) {
            for (let i = 0; i < this.units.length; i++) {
                if (this.units[i].code === updatedUnit.code) {
                    this.units[i] = updatedUnit;
                    break;
                }
            }
        },
        onUnitDeleted(code) {
            for (let i = 0; i < this.units.length; i++) {
                if (this.units[i].code === code) {
                    this.units.splice(i, 1);
                    break;
                }
            }
        }
    }
});
// Router
const router = new VueRouter({
    routes: [
        { path: '/loginpage', component: Loginpage },
        { path: '/dashboard', component: Dashboard },
    ],
});

const app = new Vue({
    el: '#app',
    router: router

});