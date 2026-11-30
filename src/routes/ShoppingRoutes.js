const r=require("express").Router(),crud=require("../controllers/crudFactory"),{ShoppingItem}=require("../models"),rel=require("../controllers/relations");
r.post("/",rel.createShoppingItem);
r.get("/",crud(ShoppingItem).list);r.get("/:id",crud(ShoppingItem).get);r.put("/:id",crud(ShoppingItem).update);r.delete("/:id",crud(ShoppingItem).remove);
module.exports=r;
