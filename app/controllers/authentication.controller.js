import bcryptjs from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import dotenv from "dotenv";
import {
  createErrorResponse,
  createSuccessResponse,
} from "../utils/create-reponse.js";

dotenv.config();

export const usuarios = [];

async function login(req, res) {
  const user = req.body.user;
  const password = req.body.password;

  if (!user || !password) {
    return createErrorResponse(res, 400, "Los campos están incompletos");
  }

  const usuarioAResvisar = usuarios.find((usuario) => usuario.user === user);

  if (!usuarioAResvisar) {
    return createErrorResponse(res, 400, "Error durante login");
  }

  const loginCorrecto = await bcryptjs.compare(
    password,
    usuarioAResvisar.password,
  );

  if (!loginCorrecto) {
    return createErrorResponse(res, 400, "Error durante login");
  }

  const token = jsonwebtoken.sign(
    { user: usuarioAResvisar.user },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRATION },
  );

  const cookieOption = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000,
    ),
    path: "/",
  };

  res.cookie("jwt", token, cookieOption);
  return createSuccessResponse(res, 200, "Usuario loggeado", "/admin");
}

async function register(req, res) {
  const user = req.body.user;
  const password = req.body.password;
  const email = req.body.email;

  if (!user || !password || !email) {
    return createErrorResponse(res, 400, "Los campos están incompletos");
  }

  const usuarioAResvisar = usuarios.find((usuario) => usuario.user === user);

  if (usuarioAResvisar) {
    return createErrorResponse(res, 400, "Este usuario ya existe");
  }

  const salt = await bcryptjs.genSalt(5);
  const hashPassword = await bcryptjs.hash(password, salt);
  const nuevoUsuario = {
    user,
    email,
    password: hashPassword,
  };

  usuarios.push(nuevoUsuario);

  return createSuccessResponse(
    res,
    201,
    `Usuario ${nuevoUsuario.user} agregado`,
    "/",
  );
}

export const methods = {
  login,
  register,
};
