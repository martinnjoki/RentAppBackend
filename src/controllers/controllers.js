const {
    TableMaster,
    FarmModel,
    findUser,
    AllUsersModel,
    UserTable,
    RolesModel,
    ApartmentModel,
    HouseModel,
    BillsModel,
    StatusModel,
    ConditionModel,
    ConditionStateModel,
    TenantOutModel
} = require("../models/models");


const FetchController = (app) => {
    app.post("/api/users/verify", (req, res) => {
        findUser(req, res);
    });

    app.get("/api/all-users", (req, res) => {
        new UserTable("_user", AllUsersModel).retrieve(req, res);
    });

    app.post("/api/all-users/", (req, res) => {
        new UserTable("_user", AllUsersModel).add(req, res);
    });

    app.post("/api/all-users/delete", (req, res) => {
        new UserTable("_user", AllUsersModel).delete(req, res);
    });

    app.post("/api/all-users/update", (req, res) => {
        new UserTable("_user", AllUsersModel).update(req, res);
    });

    app.get("/api/apartment", (req, res) => {
        new TableMaster("apartment", ApartmentModel).retrieve(req, res);
    });

    app.post("/api/apartment/", (req, res) => {
        new TableMaster("apartment", ApartmentModel).add(req, res);
    });

    app.post("/api/apartment/delete", (req, res) => {
        new TableMaster("apartment", ApartmentModel).delete(req, res);
    });

    app.post("/api/apartment/update", (req, res) => {
        new TableMaster("apartment", ApartmentModel).update(req, res);
    });

    app.get("/api/houses", (req, res) => {
        new TableMaster("house", HouseModel).retrieve(req, res);
    });

    app.post("/api/houses/", (req, res) => {
        new TableMaster("house", HouseModel).add(req, res);
    });

    app.post("/api/houses/delete", (req, res) => {
        new TableMaster("house", HouseModel).delete(req, res);
    });

    app.post("/api/houses/update", (req, res) => {
        new TableMaster("house", HouseModel).update(req, res);
    });

    app.get("/api/role", (req, res) => {
        new TableMaster("role", RolesModel).retrieve(req, res);
    });

    app.post("/api/role/", (req, res) => {
        new TableMaster("role", RolesModel).add(req, res);
    });

    app.post("/api/role/delete", (req, res) => {
        new TableMaster("role", RolesModel).delete(req, res);
    });

    app.post("/api/role/update", (req, res) => {
        new TableMaster("role", RolesModel).update(req, res);
    });

    app.get("/api/bills", (req, res) => {
        new TableMaster("bill", BillsModel).retrieve(req, res);
    });
    app.post("/api/bills/", (req, res) => {
        new TableMaster("bill", BillsModel).add(req, res);
    });
    app.post("/api/bills/delete", (req, res) => {
        new TableMaster("bill", BillsModel).delete(req, res);
    });

    app.post("/api/bills/update", (req, res) => {
        new TableMaster("bill", BillsModel).update(req, res);
    });

    app.get("/api/status", (req, res) => {
        new TableMaster("status", StatusModel).retrieve(req, res);
    });

    app.post("/api/status/", (req, res) => {
        new TableMaster("status", StatusModel).add(req, res);
    });

    app.post("/api/status/delete", (req, res) => {
        new TableMaster("status", StatusModel).delete(req, res);
    });

    app.post("/api/status/update", (req, res) => {
        new TableMaster("status", StatusModel).update(req, res);
    });


    app.get("/api/condition", (req, res) => {
        new TableMaster("condition", ConditionModel).retrieve(req, res);
    });
    app.post("/api/condition/", (req, res) => {
        new TableMaster("condition", ConditionModel).add(req, res);
    });
    app.post("/api/condition/delete", (req, res) => {
        new TableMaster("condition", ConditionModel).delete(req, res);
    });
    app.post("/api/condition/delete-all", (req, res) => {
        new TableMaster("condition", ConditionModel).deleteAll(req, res);
    });
    app.post("/api/condition/update", (req, res) => {
        new TableMaster("condition", ConditionModel).update(req, res);
    });


    app.get("/api/tenant-out", (req, res) => {
        new TableMaster("tenant-out", TenantOutModel).retrieve(req, res);
    });
    app.post("/api/tenant-out/", (req, res) => {
        new TableMaster("tenant-out", TenantOutModel).add(req, res);
    });
    app.post("/api/tenant-out/delete", (req, res) => {
        new TableMaster("tenant-out", TenantOutModel).delete(req, res);
    });
    app.post("/api/tenant-out/delete-all", (req, res) => {
        new TableMaster("tenant-out", TenantOutModel).deleteAll(req, res);
    });
    app.post("/api/tenant-out/update", (req, res) => {
        new TableMaster("tenant-out", TenantOutModel).update(req, res);
    });



    app.get("/api/condition-state", (req, res) => {
        new TableMaster("condition-state", ConditionStateModel).retrieve(req, res);
    });
    app.post("/api/condition-state/", (req, res) => {
        new TableMaster("condition-state", ConditionStateModel).add(req, res);
    });
    app.post("/api/condition-state/delete", (req, res) => {
        new TableMaster("condition-state", ConditionStateModel).delete(req, res);
    });
    app.post("/api/condition-state/delete-all", (req, res) => {
        new TableMaster("condition-state", ConditionStateModel).deleteAll(req, res);
    });
    app.post("/api/condition-state/update", (req, res) => {
        new TableMaster("condition-state", ConditionStateModel).update(req, res);
    });

};

module.exports = {
    FetchController,
};
