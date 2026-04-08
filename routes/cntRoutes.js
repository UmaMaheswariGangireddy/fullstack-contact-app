const Router = require('express')
const { createContact, getAllContact, getSingleContact } = require('../controller/cntController')
const router = Router()

router.post('/contact',createContact)
router.get('/contact',getAllContact)
router.get('/contact/:id', getSingleContact)


module.exports = router;