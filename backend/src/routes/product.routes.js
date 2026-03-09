const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const upload = require("../middlewares/upload.middleware");

const {
  createProduct,
  getProducts,
  getAllProducts,
  updateProduct,
  deleteProduct,
    getProductCategories,
    getProductSearch,
    downloadDocument
} = require("../controllers/product.controller");

const router = express.Router();

router.get("/", getProducts);

router.get("/admin", auth, role("admin"), getAllProducts);



router.post(
    "/",
    auth,
    role("admin"),
    upload.fields([
    { name:"cover",maxCount:1 },
    { name:"document",maxCount:1 },
    { name:"preview",maxCount:1 }
    ]),
    createProduct
    );


router.put("/:id", auth, role("admin"), updateProduct);

router.delete("/:id", auth, role("admin"), deleteProduct);

router.get("/categories", getProductCategories);

router.get("/search", getProductSearch);

router.get(
    "/download/:productId",
    auth,
    downloadDocument
  );

module.exports = router;