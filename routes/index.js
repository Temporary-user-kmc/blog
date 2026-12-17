var express = require("express");
var router = express.Router();

const prisma = require("../lib/prisma");

// 一覧表示
router.get("/", async function (req, res, next) {
  try {
    const posts = await prisma.post.findMany({ orderBy: { postedAt: "desc" } });
    res.render("index", { posts: posts });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching data");
  }
});

// 新規投稿
router.post("/", async function (req, res, next) {
  try {
    await prisma.post.create({
      data: {
        title: req.body.title,
        postedAt: new Date(req.body.postedAt),
        content: req.body.content,
      },
    });
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating post");
  }
});

module.exports = router;
