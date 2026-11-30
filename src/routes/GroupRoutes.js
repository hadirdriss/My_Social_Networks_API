const r=require("express").Router(), crud=require("../controllers/crudFactory"), {Group}=require("../models"), rel=require("../controllers/relations");
const c=crud(Group);
r.post("/",c.create);r.get("/",c.list);r.get("/:id",c.get);r.put("/:id",c.update);r.delete("/:id",c.remove);
r.post("/:id/members",rel.addGroupMember);r.get("/:id/members",rel.groupMembers);
r.post("/:id/administrators",rel.addGroupAdmin);r.get("/:id/administrators",rel.groupAdmins);
module.exports=r;
