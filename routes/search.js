var express = require("express");
var router = express.Router();

const prisma = require("../lib/prisma");

// 検索結果(POSTでのみ表示)
router.post("/", async function (req, res, next) {
  const keyword = req.body.keyword || "";
  try {
    const posts = await prisma.post.findMany({
      where: {
        OR: [
          { title: { contains: keyword } },
          { content: { contains: keyword } },
        ],
      },
      orderBy: { postedAt: "desc" },
    });
    res.render("search", { posts: posts, keyword: keyword });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error searching posts");
  }
});

module.exports = router;
