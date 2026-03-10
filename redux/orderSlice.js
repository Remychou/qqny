import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 模拟订单数据
const mockOrders = [
  {
    id: 1,
    productId: 1,
    productName: '情趣内衣套装',
    price: 199,
    quantity: 1,
    totalAmount: 199,
    status: 'pending',
    createdAt: new Date().getTime() - 86400000,
    consumerId: 1,
    merchantId: 1,
  },
  {
    id: 2,
    productId: 3,
    productName: '情趣丝袜',
    price: 59,
    quantity: 2,
    totalAmount: 118,
    status: 'completed',
    createdAt: new Date().getTime() - 172800000,
    consumerId: 1,
    merchantId: 2,
  },
];

// 模拟创建订单API
export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      const newOrder = {
        id: Date.now(),
        ...orderData,
        status: 'pending',
        createdAt: Date.now(),
      };
      return newOrder;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 模拟获取订单列表API
export const fetchOrders = createAsyncThunk(
  'order/fetchOrders',
  async (userId, { rejectWithValue }) => {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      // 模拟返回用户的订单
      return mockOrders.filter(order => order.consumerId === userId || order.merchantId === userId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 初始化状态
const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
};

// 创建orderSlice
const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    // 创建订单
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.push(action.payload);
        state.currentOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 获取订单列表
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;