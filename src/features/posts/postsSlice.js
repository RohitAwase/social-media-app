import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );

      if (!response.ok) {
        throw new Error("Unable to fetch posts");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchUser = createAsyncThunk(
  "posts/fetchUser",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userId}`,
      );

      if (!response.ok) {
        throw new Error("Unable to fetch user information");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const postsSlice = createSlice({
  name: "posts",

  initialState: {
    posts: [],
    status: "idle",
    error: null,
    users: {},
    userStatuses: {},
    userErrors: {},
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(fetchUser.pending, (state, action) => {
        const id = action.meta.arg;
        state.userStatuses[id] = "loading";
        state.userErrors[id] = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        const id = action.meta.arg;
        state.userStatuses[id] = "succeeded";
        state.users[id] = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        const id = action.meta.arg;
        state.userStatuses[id] = "failed";
        state.userErrors[id] = action.payload;
      });
  },
});

export default postsSlice.reducer;
