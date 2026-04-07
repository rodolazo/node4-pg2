const { pool } = require("./connection");

const getDate = async () => {
  const result = await pool.query("SELECT NOW()");
  return result.rows[0].now;
};

const getPosts = async () => {
  const { rows } = await pool.query("SELECT * FROM posts");
  return rows;
};

const publishPost = async (titulo, img, descripcion) => {
  const values = [titulo, img, descripcion];
  const consulta =
    "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, 0)";
  const result = await pool.query(consulta, values);
  console.log(result.rowCount);
};

const deletePost = async (id) => {
  const values = [id];
  const consulta = "DELETE FROM posts WHERE id = $1";
  const result = await pool.query(consulta, values);
  console.log(result.rowCount);
};

const updatePostTitulo = async (titulo, id) => {
  const consulta = "UPDATE posts SET titulo = $1 WHERE id = $2";
  const values = [titulo, id];
  const result = await pool.query(consulta, values);
  console.log(result.rowCount);
};

const updatePostImg = async (img, id) => {
  const consulta = "UPDATE posts SET img = $1 WHERE id = $2";
  const values = [img, id];
  const result = await pool.query(consulta, values);
  console.log(result.rowCount);
};

module.exports = {
  getDate,
  getPosts,
  publishPost,
  deletePost,
  updatePostTitulo,
  updatePostImg,
};

/*



const deleteViaje = async (id) => {
  const values = [id];
  const consulta = "DELETE FROM viajes WHERE id = $1";
  const result = await pool.query(consulta, values);
};

*/
