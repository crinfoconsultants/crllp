const express = require("express");

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

const upload = require("../middlewares/upload.middleware");

const {

createBlog,
getBlogs,
getBlog,
getAdminBlogs,
updateBlog,
deleteBlog

} = require("../controllers/blog.controller");

const router = express.Router();

router.get("/",getBlogs);

router.get("/:slug",getBlog);

router.get("/admin/all",auth,role("admin"),getAdminBlogs);

router.post(
"/",
auth,
role("admin"),
upload.single("cover"),
createBlog
);

router.put("/:id",auth,role("admin"),updateBlog);

router.delete("/:id",auth,role("admin"),deleteBlog);

module.exports = router;