const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const postController = require("../controllers/post.controller");
const upload = require("../middleware/upload.middleware");

router.post("/", auth, postController.createPost);
router.get("/feed", auth, postController.getFeed);
router.post("/:id/like", auth, postController.like);
router.post("/:id/unlike", auth, postController.unlike);
router.post("/", auth, upload.single("media"), postController.createPost);

module.exports = router;
