const asyncHandler = require("express-async-handler")
const Contact = require("../models/contactModel.js")

const getContacts = asyncHandler(async(req,res) => {
    const Contacts = await Contact.find({user_id: req.user.user.id})
    res.status(200).json(Contacts)
})

const getContact = asyncHandler(async(req,res) => {
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404)
        throw new Error("Contact Not Found")
    }
    res.status(200).json(contact)
})


const createContact = asyncHandler(async(req,res) => {
    const {name , email , phone} = req.body
    if(!name || !email || !phone){
        res.status(400)
        throw new Error("All Fields Required")
    }
    const contact = await Contact.create({
        name,
        email,
        phone,
        user_id: req.user.user.id
    })
    await contact.save()
    res.status(201).json(contact)
})

const updateContact = asyncHandler(async(req,res) => {
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404)
        throw new Error("Contact Not Found")
    }

    if(contact.user_id.toString() !== req.user.user.id){
        res.status(403)
        throw new Error("User Dont Have Permission")
    }

    const updatedContact = await Contact.findByIdAndUpdate(req.params.id , req.body , {new : true})
    res.status(200).json(updatedContact)
})

const deleteContact = asyncHandler(async(req,res) => {
    const contact = await Contact.findById(req.params.id)
    if(!contact){
        res.status(404)
        throw new Error("Contact Not Found")
    }

    if(contact.user_id.toString() !== req.user.user.id){
        res.status(403)
        throw new Error("User Dont Have Permission")
    }

    await Contact.findByIdAndDelete(req.params.id)
    res.status(200).json(contact)
})

module.exports = {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
}