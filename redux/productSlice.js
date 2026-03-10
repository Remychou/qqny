import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 模拟商品数据
const mockProducts = [
  {
    id: 1,
    name: '情趣内衣套装',
    price: 199,
    description: '性感蕾丝材质，舒适透气',
    merchantId: 1,
    merchantName: '情趣用品店',
    stock: 100,
    images: []
  },
  {
    id: 2,
    name: '情趣睡衣',
    price: 129,
    description: '丝质面料，柔软亲肤',
    merchantId: 1,
    merchantName: '情趣用品店',
    stock: 50,
    images: []
  },
  {
    id: 3,
    name: '情趣丝袜',
    price: 59,
    description: '超薄透明，弹性十足',
    merchantId: 2,
    merchantName: '性感服饰店',
    stock: 200,
    images: []
  },
  {
    id: 4,
    name: '情趣内衣单件',
    price: 89,
    description: '时尚设计，彰显魅力',
    merchantId: 2,
    merchantName: '性感服饰店',
    stock: 80,
    images: []
  }
];

// 模拟获取商品列表API
export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockProducts;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 模拟获取商品详情API
export const fetchProductById = createAsyncThunk(
  'product/fetchProductById',
  async (productId, { rejectWithValue }) => {
    try {
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 300));
      const product = mockProducts.find(p => p.id === productId);
      if (!product) {
        throw new Error('商品不存在');
      }
      return product;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 初始化状态
const initialState = {
  products: [],
  currentProduct: null,
  loading: false,
  error: null,
};

// 创建productSlice
const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    // 获取商品列表
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 获取商品详情
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentProduct } = productSlice.actions;
export default productSlice.reducer;