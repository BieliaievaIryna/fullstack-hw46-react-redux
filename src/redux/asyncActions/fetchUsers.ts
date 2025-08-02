import { createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../types";

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = createAsyncThunk<User[], void, { rejectValue: string }>(
  'users/fetchUsers',
  async (_, thunkAPI) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const response = await fetch(API_URL);
      if (!response.ok) {
        return thunkAPI.rejectWithValue(`Помилка при завантаженні користувачів: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error: unknown) {
      return thunkAPI.rejectWithValue("Невідома помилка");
    }
  }
);
