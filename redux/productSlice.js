import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// 模拟产品数据
const mockProducts = [
  {
    id: 1,
    name: '情趣内衣套装 - 红色诱惑',
    price: 199,
    category: 'finished',
    description: '高品质情趣内衣套装，舒适透气，性感诱惑',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 2,
    name: '情趣内衣套装 - 黑色神秘',
    price: 299,
    category: 'finished',
    description: '经典黑色系，神秘而性感',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 3,
    name: '情趣内衣套装 - 白色纯洁',
    price: 159,
    category: 'finished',
    description: '白色系，纯洁而优雅',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 4,
    name: '蕾丝面料 - 优质进口',
    price: 59,
    category: 'materials',
    description: '进口蕾丝面料，柔软舒适，质感上乘',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 5,
    name: '丝绸面料 - 顶级品质',
    price: 89,
    category: 'materials',
    description: '顶级丝绸面料，光滑细腻',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 6,
    name: '代加工服务 - 小批量',
    price: 99,
    category: 'processing',
    description: '小批量代加工服务，质量保证',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  },
  {
    id: 7,
    name: '代加工服务 - 大批量',
    price: 79,
    category: 'processing',
    description: '大批量代加工服务，价格优惠',
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  }
];

// 模拟获取产品列表API
const mockGetProducts = async () => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockProducts;
};

// 模拟获取产品详情API
const mockGetProductById = async (id) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  const product = mockProducts.find(p => p.id === parseInt(id));
  if (!product) {
    throw new Error('产品不存在');
  }
  return product;
};

// 模拟上传产品API
const mockUploadProduct = async (productData) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newProduct = {
    id: Math.floor(Math.random() * 1000),
    ...productData,
    merchantId: 2,
    merchantName: '情趣内衣专卖店'
  };
  mockProducts.push(newProduct);
  return newProduct;
};

// 异步获取产品列表thunk
export const getProducts = createAsyncThunk(
  'product/getProducts',
  async (_, { rejectWithValue }) => {
    try {
      const products = await mockGetProducts();
      return products;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步获取产品详情thunk
export const getProductById = createAsyncThunk(
  'product/getProductById',
  async (id, { rejectWithValue }) => {
    try {
      const product = await mockGetProductById(id);
      return product;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 异步上传产品thunk
export const uploadProduct = createAsyncThunk(
  'product/uploadProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const newProduct = await mockUploadProduct(productData);
      return newProduct;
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
    // 同步清除当前产品
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    // 同步清除错误
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // 获取产品列表
    builder
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 获取产品详情
    builder
      .addCase(getProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // 上传产品
    builder
      .addCase(uploadProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products.push(action.payload);
      })
      .addCase(uploadProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentProduct, clearError } = productSlice.actions;
export default productSlice.reducer;