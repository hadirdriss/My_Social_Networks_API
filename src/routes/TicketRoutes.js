const r=require("express").Router(),crud=require("../controllers/crudFactory"),{TicketType,Ticket}=require("../models"),rel=require("../controllers/relations");
const t=crud(TicketType),b=crud(Ticket);
r.post("/types",t.create);r.get("/types",t.list);r.get("/types/:id",t.get);r.put("/types/:id",t.update);r.delete("/types/:id",t.remove);
r.post("/purchase/:typeId",rel.buyTicket);r.get("/",b.list);r.get("/:id",b.get);r.put("/:id",b.update);r.delete("/:id",b.remove);
module.exports=r;
