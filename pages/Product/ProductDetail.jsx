import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../redux/productSlice';
import { createOrder } from '../../redux/orderSlice';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout, Card, Button, Input, message, Form } from 'antd';
import { ShoppingCartOutlined, MessageOutlined } from '@ant-design/icons';

const { Content, Footer } = Layout;

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProduct, loading } = useSelector(state => state.product);
  const { user } = useSelector(state => state.auth);
  const [quantity, setQuantity] = useState(1);
  const [form] = Form.useForm();

  // 加载商品详情
  useEffect(() => {
    dispatch(fetchProductById(Number(id)));
  }, [dispatch, id]);

  // 处理数量变化
  const handleQuantityChange = (value) => {
    setQuantity(value);
  };

  // 处理下单
  const handleOrder = async () => {
    try {
      if (!currentProduct) return;

      const orderData = {
        productId: currentProduct.id,
        productName: currentProduct.name,
        price: currentProduct.price,
        quantity: quantity,
        totalAmount: currentProduct.price * quantity,
        consumerId: user.id,
        merchantId: currentProduct.merchantId,
      };

      await dispatch(createOrder(orderData)).unwrap();
      message.success('下单成功');
      navigate('/order');
    } catch (error) {
      message.error('下单失败');
    }
  };

  // 处理联系商家
  const handleContact = () => {
    if (!currentProduct) return;
    navigate(`/chat?merchantId=${currentProduct.merchantId}&merchantName=${currentProduct.merchantName}`);
  };

  if (loading) {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '24px' }}>
          <div style={{ textAlign: 'center', padding: '48px' }}>加载中...</div>
        </Content>
      </Layout>
    );
  }

  if (!currentProduct) {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '24px' }}>
          <div style={{ textAlign: 'center', padding: '48px' }}>商品不存在</div>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ height: 400, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span>商品图片</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ marginBottom: '16px' }}>{currentProduct.name}</h2>
              <p style={{ fontSize: '24px', color: '#ff4d4f', marginBottom: '24px' }}>¥{currentProduct.price}</p>
              <p style={{ marginBottom: '16px' }}>库存: {currentProduct.stock}</p>
              <p style={{ marginBottom: '16px' }}>商家: {currentProduct.merchantName}</p>
              <p style={{ marginBottom: '24px' }}>描述: {currentProduct.description}</p>

              <Form form={form} layout="vertical" style={{ marginBottom: '24px' }}>
                <Form.Item label="购买数量">
                  <Input.Number
                    min={1}
                    max={currentProduct.stock}
                    value={quantity}
                    onChange={handleQuantityChange}
                    style={{ width: 120 }}
                  />
                </Form.Item>
              </Form>

              <div style={{ display: 'flex', gap: '16px' }}>
                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleOrder}
                  style={{ flex: 1 }}
                >
                  立即下单
                </Button>
                <Button
                  size="large"
                  icon={<MessageOutlined />}
                  onClick={handleContact}
                >
                  联系商家
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        情趣内衣采销平台 ©{new Date().getFullYear()} 版权所有
      </Footer>
    </Layout>
  );
};

export default ProductDetail;