const r=require("express").Router(),crud=require("../controllers/crudFactory"),{Carpool}=require("../models"),rel=require("../controllers/relations");
r.post("/",rel.createCarpool);
r.get("/",crud(Carpool).list);r.get("/:id",crud(Carpool).get);r.put("/:id",crud(Carpool).update);r.delete("/:id",crud(Carpool).remove);
module.exports=r;
