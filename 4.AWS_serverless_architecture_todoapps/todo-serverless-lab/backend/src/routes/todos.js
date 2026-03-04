import * as dynamoService from '../services/dynamoService.js';
import * as response from '../utils/response.js';

export const handleGet = async (userId) => {
  const todos = await dynamoService.getTodos(userId);
  return response.success(todos);
};

export const handlePost = async (userId, body) => {
  const data = JSON.parse(body);
  if (!data?.title) {
    return response.badRequest('Missing title');
  }

  const todo = await dynamoService.createTodo(userId, data.title);
  return response.created(todo);
};

export const handlePut = async (userId, pathParameters, body) => {
  const todoId = pathParameters?.id;
  if (!todoId) {
    return response.badRequest('Missing todo ID');
  }

  const data = JSON.parse(body);
  if (data?.completed === undefined) {
    return response.badRequest('Missing completed status');
  }

  const updatedTodo = await dynamoService.updateTodo(userId, todoId, data.completed);
  return response.success(updatedTodo);
};

export const handleDelete = async (userId, pathParameters) => {
  const todoId = pathParameters?.id;
  if (!todoId) {
    return response.badRequest('Missing todo ID');
  }

  await dynamoService.deleteTodo(userId, todoId);
  return response.noContent();
};
