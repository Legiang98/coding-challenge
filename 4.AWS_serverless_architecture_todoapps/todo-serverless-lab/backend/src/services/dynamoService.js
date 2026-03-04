import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { 
  DynamoDBDocumentClient, 
  PutCommand, 
  QueryCommand, 
  DeleteCommand,
  UpdateCommand
} from "@aws-sdk/lib-dynamodb";
import crypto from "crypto";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.TABLE_NAME;

export const createTodo = async (userId, title) => {
  const todoId = crypto.randomUUID();
  const timestamp = new Date().toISOString();
  
  const params = {
    TableName: TABLE_NAME,
    Item: {
      userId,
      todoId,
      title,
      completed: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
  };

  await docClient.send(new PutCommand(params));
  return params.Item;
};

export const getTodos = async (userId) => {
  const params = {
    TableName: TABLE_NAME,
    KeyConditionExpression: "userId = :userId",
    ExpressionAttributeValues: {
      ":userId": userId
    }
  };

  const { Items } = await docClient.send(new QueryCommand(params));
  return Items || [];
};

export const updateTodo = async (userId, todoId, completed) => {
  const params = {
    TableName: TABLE_NAME,
    Key: { userId, todoId },
    UpdateExpression: "set completed = :completed, updatedAt = :updatedAt",
    ExpressionAttributeValues: {
      ":completed": completed,
      ":updatedAt": new Date().toISOString()
    },
    ReturnValues: "ALL_NEW"
  };

  const { Attributes } = await docClient.send(new UpdateCommand(params));
  return Attributes;
};

export const deleteTodo = async (userId, todoId) => {
  const params = {
    TableName: TABLE_NAME,
    Key: { userId, todoId }
  };

  await docClient.send(new DeleteCommand(params));
};
