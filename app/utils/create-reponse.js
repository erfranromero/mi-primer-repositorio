export const createErrorResponse = (res, status, message) => {
  return res.status(status).send({
    status: "Error",
    message,
  });
};


export const createSuccessResponse = (res, status, message, redirect) => {
  return res.status(status).send({
    status: "ok",
    message,
    redirect,
  });
};

export const createSuccessResponseWithData = (res, status, message, data) => {
  return res.status(status).send({
    status: "ok",
    message,
    data,
  });
};
