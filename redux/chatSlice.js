import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 模拟聊天记录数据
const mockMessages = {
  1: [
    { id: 1, senderId: 1, receiverId: 2, content: '你好，这个商品还有货吗？', timestamp: new Date().getTime() - 3600000 },
    { id: 2, senderId: 2, receiverId: 1, content: '有的，请问您需要什么尺码？', timestamp: new Date().getTime() - 3500000 },
    { id: 3, senderId: 1, receiverId: 2, content: 'M码就可以，能优惠吗？', timestamp: new Date().getTime() - 3400000 },
    { id: 4, senderId: 2, receiverId: 1, content: '可以给您打9折，请问您要几件？', timestamp: new Date().getTime() - 3300000 },
  ],
};

// 模拟获取聊天记录API
export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async ({ userId, merchantId }, { rejectWithValue }) => {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      // 生成聊天会话ID
      const chatId = `${Math.min(userId, merchantId)}-${Math.max(userId, merchantId)}`;
      return {
        chatId,
        messages: mockMessages[chatId] || [],
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 模拟发送消息API
export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ chatId, senderId, receiverId, content }, { rejectWithValue }) => {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 300));
      const newMessage = {
        id: Date.now(),
        senderId,
        receiverId,
        content,
        timestamp: Date.now(),
      };
      return { chatId, message: newMessage };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 初始化状态
const initialState = {
  conversations: {},
  currentChatId: null,
  loading: false,
  error: null,
};

// 创建chatSlice
const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setCurrentChatId: (state, action) => {
      state.currentChatId = action.payload;
    },
    clearCurrentChat: (state) => {
      state.currentChatId = null;
    },
  },
  extraReducers: (builder) => {
    // 获取聊天记录
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loading = false;
        const { chatId, messages } = action.payload;
        state.conversations[chatId] = messages;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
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
        if (!state.conversations[chatId]) {
          state.conversations[chatId] = [];
        }
        state.conversations[chatId].push(message);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentChatId, clearCurrentChat } = chatSlice.actions;
export default chatSlice.reducer;