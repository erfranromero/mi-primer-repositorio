import {
  createErrorResponse,
  createSuccessResponseWithData,
} from "../utils/create-reponse.js";

const articulos = [];

async function getArticles(req, res) {
  return createSuccessResponseWithData(res, 200, undefined, articulos);
}

async function editArticle(req, res) {
  const body = req.body;
  const id = parseInt(req.params.id, 10); // asegurar que sea número

  if (!id) {
    return createErrorResponse(res, 400, "Indica un ID");
  }

  if (!body || Object.keys(body).length === 0) {
    return createErrorResponse(res, 400, "La data no puede estar vacía");
  }

  const articuloIndex = articulos.findIndex((a) => a.id === id);

  if (articuloIndex === -1) {
    return createErrorResponse(res, 404, "El artículo no existe");
  }

  if (body.descripcion !== undefined) {
    if (body.descripcion === "") {
      return createErrorResponse(
        res,
        400,
        "La descripcion no puede estar vacia",
      );
    }

    articulos[articuloIndex].descripcion = body.descripcion;
  }

  if (body.precio !== undefined) {
    if (body.precio === "") {
      return createErrorResponse(res, 400, "El precio no puede estar vacio");
    }

    articulos[articuloIndex].precio = body.precio;
  }
  if (body.stock !== undefined) {
    if (body.stock === "") {
      return createErrorResponse(res, 400, "El stock no puede estar vacio");
    }

    articulos[articuloIndex].stock = body.stock;
  }

  return createSuccessResponseWithData(
    res,
    200,
    "Articulo editado correctamente",
    articulos[articuloIndex],
  );
}

async function createArticle(req, res) {
  const body = req.body;

  if (!body || Object.keys(body).length === 0) {
    return createErrorResponse(res, 400, "La data no puede estar vacía");
  }

  if (!body.descripcion) {
    return createErrorResponse(res, 400, "La descripcion no puede estar vacia");
  }

  if (!body.precio) {
    return createErrorResponse(res, 400, "El precio no puede estar vacio");
  }

  if (!body.stock) {
    return createErrorResponse(res, 400, "El stock no puede estar vacio");
  }

  const articulo = {
    id: articulos.length + 1,
    precio: body.precio,
    descripcion: body.descripcion,
    stock: body.stock,
  };

  articulos.push(articulo);

  return createSuccessResponseWithData(
    res,
    201,
    "Articulo creado correctamente",
    articulo,
  );
}

async function deleteArticle(req, res) {
  const id = parseInt(req.params.id, 10);

  if (!id) {
    return createErrorResponse(res, 400, "Indica un ID");
  }

  const articuloIndex = articulos.findIndex((a) => a.id === id);

  if (articuloIndex === -1) {
    return createErrorResponse(res, 404, "El artículo no existe");
  }

  const eliminado = articulos.splice(articuloIndex, 1)[0];

  return createSuccessResponseWithData(
    res,
    200,
    "Articulo eliminado correctamente",
    eliminado,
  );
}

export const methods = {
  getArticles,
  editArticle,
  createArticle,
  deleteArticle,
};
