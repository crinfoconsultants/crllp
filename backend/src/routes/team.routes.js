const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const upload = require("../middlewares/upload.middleware");

const {
getTeam,
getAllTeam,
createMember,
deleteMember
} = require("../controllers/team.controllers");

const router = express.Router();

router.get("/",getTeam);

router.get("/admin",auth,role("admin"),getAllTeam);

router.post(
"/",
auth,
role("admin"),
upload.single("photo"),
createMember
);

router.delete(
"/:id",
auth,
role("admin"),
deleteMember
);

module.exports = router;