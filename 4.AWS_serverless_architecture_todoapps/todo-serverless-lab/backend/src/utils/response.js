export const buildResponse = (statusCode, body) => {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true,
    },
    body: JSON.stringify(body),
  };
};

export const success = (body) => buildResponse(200, body);
export const created = (body) => buildResponse(201, body);
export const noContent = () => buildResponse(204, '');
export const badRequest = (message) => buildResponse(400, { error: message });
export const serverError = (message) => buildResponse(500, { error: message });
export const notFound = (message) => buildResponse(404, { error: message });
