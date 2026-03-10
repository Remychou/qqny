import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 模拟订单数据
const mockOrders = [
  {
    id: 1,
    productId: 1,
    productName: '情趣内衣套装 - 红色诱惑',
    price: 199,
    quantity: 1,
    totalAmount: 199,
    status: 'pending',
    createdAt: new Date().toISOString(),
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 2,
    productId: 4,
    productName: '蕾丝面料 - 优质进口',
    price: 59,
    quantity: 5,
    totalAmount: 295,
    status: 'completed',
    createdAt: new Date().toISOString(),
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  }
];

// 模拟获取订单列表API
const mockGetOrders = async () => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockOrders;
};

// 模拟创建订单API
const mockCreateOrder = async (orderData) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newOrder = {
    id: Math.floor(Math.random() * 1000),
    ...orderData,
    totalAmount: orderData.price * orderData.quantity,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  mockOrders.push(newOrder);
  return newOrder;
};

// 模拟更新订单状态API
const mockUpdateOrderStatus = async (orderId, status) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  const order = mockOrders.find(o => o.id === orderId);
  if (!order) {
    throw new Error('订单不存在');
  }
  order.status = status;
  return order;
};

// 异步获取订单列表thunk
export const getOrders = createAsyncThunk(
  'order/getOrders',
  async (_, { rejectWithValue }) => {
    try {
      const orders = await mockGetOrders();
      return orders;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步创建订单thunk
export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const newOrder = await mockCreateOrder(orderData);
      return newOrder;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步更新订单状态thunk
export const updateOrderStatus = createAsyncThunk(
  'order/updateOrderStatus',
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const updatedOrder = await mockUpdateOrderStatus(orderId, status);
      return updatedOrder;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 初始化状态
const initialState = {
  orders: [],
  loading: false,
  error: null,
};

// 创建orderSlice
const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    // 同步清除错误
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // 获取订单列表
    builder
      .addCase(getOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 创建订单
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.push(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 更新订单状态
    builder
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedOrder = action.payload;
        const index = state.orders.findIndex(o => o.id === updatedOrder.id);
        if (index !== -1) {
          state.orders[index] = updatedOrder;
        }
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = orderSlice.actions;
export default orderSlice.reducer;