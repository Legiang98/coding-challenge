import * as todosRoute from './routes/todos.js';
import { serverError, notFound } from './utils/response.js';

export const handler = async (event) => {
  console.log('Event:', JSON.stringify(event));

  try {
    const userId = event.requestContext?.authorizer?.jwt?.claims?.sub;
    
    if (!userId) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'Unauthorized: missing user token' }),
      };
    }

    const { routeKey, body, pathParameters } = event;

    switch (routeKey) {
      case 'GET /todos':
        return await todosRoute.handleGet(userId);
      case 'POST /todos':
        return await todosRoute.handlePost(userId, body);
      case 'PUT /todos/{id}':
        return await todosRoute.handlePut(userId, pathParameters, body);
      case 'DELETE /todos/{id}':
        return await todosRoute.handleDelete(userId, pathParameters);
      default:
        return notFound('Route not found');
    }
  } catch (error) {
    console.error('Unhandled error:', error);
    return serverError('Internal server error');
  }
};
