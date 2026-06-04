const express = require("express")
const { getContacts, getContact, createContact, updateContact, deleteContact } = require("../controllers/contactController")
const validateToken = require("../middleware/validateTokenHandler")
const router = express.Router()


router.get("/", validateToken , getContacts)

router.get("/:id" , validateToken , getContact)

router.post("/", validateToken , createContact)

router.put("/:id", validateToken , updateContact)

router.delete("/:id", validateToken , deleteContact)



module.exports = router