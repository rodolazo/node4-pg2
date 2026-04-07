const express = require("express");
const cors = require("cors");
const {
  getPosts,
  getDate,
  publishPost,
  deletePost,
  updatePostTitulo,
  updatePostImg,
} = require("./database/queries");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3000;

app.listen(PORT, (error) => {
  if (error) {
    console.error("Hubo un error al iniciar el servidor", error);
    return;
  }
  console.log(`Servidor iniciado en el puerto ${PORT}`);
});

app.get("/date", async (req, res) => {
  try {
    const mydate = await getDate();
    res.status(200).json(mydate);
  } catch (err) {
    console.log("Error en la consulta get", err);
    res.status(500).json({
      error: err.code,
      message: err.message,
    });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await getPosts();
    res.status(200).json(posts);
  } catch (err) {
    console.log("Error en la consulta get", err);
    res.status(500).json({
      error: err.code,
      message: err.message,
    });
  }
});

app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion } = req.body;
    await publishPost(titulo, img, descripcion);
    res.status(201).json("Post añadido con éxito");
  } catch (err) {
    console.log("Error en la consulta post", err);
    res.status(500).json({
      error: err.code,
      message: err.message,
    });
  }
});

app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await deletePost(id);
    res.status(200).send("Post eliminado con éxito");
  } catch (err) {
    console.log("Error en la consulta delete", err);
    res.status(500).json({
      error: err.code,
      message: err.message,
    });
  }
});

app.put("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo } = req.query;
    await updatePostTitulo(titulo, id);
    res.status(200).send("Post actualizado con éxito");
  } catch (err) {
    console.log("Error en la consulta put", err);
    res.status(500).json({
      error: err.code,
      message: err.message,
    });
  }
});
