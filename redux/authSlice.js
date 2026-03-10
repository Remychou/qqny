import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import localforage from 'localforage';

// 模拟登录API
const mockLogin = async (credentials) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  // 模拟验证
  if (credentials.username === 'admin' && credentials.password === '123456') {
    return {
      id: 1,
      username: 'admin',
      role: 'consumer',
      token: 'mock-token-123456'
    };
  } else if (credentials.username === 'merchant' && credentials.password === '123456') {
    return {
      id: 2,
      username: 'merchant',
      role: 'merchant',
      token: 'mock-token-456789'
    };
  }
  throw new Error('用户名或密码错误');
};

// 模拟注册API
const mockRegister = async (userData) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  // 模拟注册成功
  return {
    id: Math.floor(Math.random() * 1000),
    username: userData.username,
    role: userData.role,
    token: `mock-token-${Math.random().toString(36).substr(2, 9)}`
  };
};

// 异步登录thunk
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const user = await mockLogin(credentials);
      // 存储用户信息到本地存储
      await localforage.setItem('user', user);
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步注册thunk
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const user = await mockRegister(userData);
      // 存储用户信息到本地存储
      await localforage.setItem('user', user);
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步退出thunk
export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      // 从本地存储删除用户信息
      await localforage.removeItem('user');
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 初始化状态
const initialState = {
  user: null,
  loading: false,
  error: null,
};

// 创建authSlice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // 同步设置用户信息
    setUser: (state, action) => {
      state.user = action.payload;
    },
    // 同步清除错误
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // 登录
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 注册
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 退出
    builder
      .addCase(logout.pending, (state) => {
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setUser, clearError } = authSlice.actions;
export default authSlice.reducer;
