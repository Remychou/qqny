import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 模拟聊天数据
const mockChats = [
  {
    id: 1,
    merchantId: 2,
    merchantName: '情趣内衣专卖店',
    messages: [
      {
        id: 1,
        sender: 'merchant',
        content: '您好，欢迎咨询！',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        sender: 'consumer',
        content: '您好，我对这款情趣内衣套装很感兴趣',
        timestamp: new Date().toISOString()
      }
    ]
  }
];

// 模拟获取聊天列表API
const mockGetChats = async () => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockChats;
};

// 模拟发送消息API
const mockSendMessage = async (chatId, message) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  const chat = mockChats.find(c => c.id === chatId);
  if (!chat) {
    throw new Error('聊天不存在');
  }
  const newMessage = {
    id: Math.floor(Math.random() * 1000),
    ...message,
    timestamp: new Date().toISOString()
  };
  chat.messages.push(newMessage);
  return newMessage;
};

// 模拟创建聊天API
const mockCreateChat = async (merchantId, merchantName) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  const newChat = {
    id: Math.floor(Math.random() * 1000),
    merchantId,
    merchantName,
    messages: []
  };
  mockChats.push(newChat);
  return newChat;
};

// 异步获取聊天列表thunk
export const getChats = createAsyncThunk(
  'chat/getChats',
  async (_, { rejectWithValue }) => {
    try {
      const chats = await mockGetChats();
      return chats;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步发送消息thunk
export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ chatId, message }, { rejectWithValue }) => {
    try {
      const newMessage = await mockSendMessage(chatId, message);
      return { chatId, message: newMessage };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步创建聊天thunk
export const createChat = createAsyncThunk(
  'chat/createChat',
  async ({ merchantId, merchantName }, { rejectWithValue }) => {
    try {
      const newChat = await mockCreateChat(merchantId, merchantName);
      return newChat;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 初始化状态
const initialState = {
  chats: [],
  currentChat: null,
  loading: false,
  error: null,
};

// 创建chatSlice
const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // 同步设置当前聊天
    setCurrentChat: (state, action) => {
      state.currentChat = action.payload;
    },
    // 同步清除当前聊天
    clearCurrentChat: (state) => {
      state.currentChat = null;
    },
    // 同步清除错误
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // 获取聊天列表
    builder
      .addCase(getChats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getChats.fulfilled, (state, action) => {
        state.loading = false;
        state.chats = action.payload;
      })
      .addCase(getChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 发送消息
    builder
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        const { chatId, message } = action.payload;
        const chat = state.chats.find(c => c.id === chatId);
        if (chat) {
          chat.messages.push(message);
        }
        if (state.currentChat && state.currentChat.id === chatId) {
          state.currentChat.messages.push(message);
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 创建聊天
    builder
      .addCase(createChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createChat.fulfilled, (state, action) => {
        state.loading = false;
        state.chats.push(action.payload);
        state.currentChat = action.payload;
      })
      .addCase(createChat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentChat, clearCurrentChat, clearError } = chatSlice.actions;
export default chatSlice.reducer;