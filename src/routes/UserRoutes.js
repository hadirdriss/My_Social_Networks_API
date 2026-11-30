const r=require("express").Router(), c=require("../controllers/UserControllers");
r.post("/",c.createUser); r.get("/",c.getUsers); r.get("/:id",c.getUserById); r.put("/:id",c.updateUser); r.delete("/:id",c.deleteUser);
module.exports=r;
