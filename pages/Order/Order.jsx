import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../../redux/orderSlice';
import { Layout, Table, Tag, Button, message } from 'antd';
import { PayCircleOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Content, Footer } = Layout;

const Order = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { orders, loading } = useSelector(state => state.order);

  // 加载订单列表
  useEffect(() => {
    if (user) {
      dispatch(fetchOrders(user.id));
    }
  }, [dispatch, user]);

  // 处理支付（模拟）
  const handlePay = (orderId) => {
    message.success('支付成功');
    // 这里可以添加支付逻辑
  };

  // 处理取消订单
  const handleCancel = (orderId) => {
    message.success('订单已取消');
    // 这里可以添加取消订单逻辑
  };

  // 订单状态标签
  const getStatusTag = (status) => {
    switch (status) {
      case 'pending':
        return <Tag color="orange">待支付</Tag>;
      case 'completed':
        return <Tag color="green">已完成</Tag>;
      case 'cancelled':
        return <Tag color="red">已取消</Tag>;
      default:
        return <Tag>未知</Tag>;
    }
  };

  // 表格列配置
  const columns = [
    {
      title: '订单ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '商品名称',
      dataIndex: 'productName',
      key: 'productName',
    },
    {
      title: '单价',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `¥${price}`,
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: '总价',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (total) => `¥${total}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => getStatusTag(status),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time) => new Date(time).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <div>
          {record.status === 'pending' && (
            <>
              <Button type="primary" icon={<PayCircleOutlined />} onClick={() => handlePay(record.id)} style={{ marginRight: '8px' }}>
                支付
              </Button>
              <Button danger icon={<CloseCircleOutlined />} onClick={() => handleCancel(record.id)}>
                取消
              </Button>
            </>
          )}
          {record.status === 'completed' && (
            <Button disabled icon={<CheckCircleOutlined />}>
              已完成
            </Button>
          )}
          {record.status === 'cancelled' && (
            <Button disabled icon={<CloseCircleOutlined />}>
              已取消
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '24px' }}>订单列表</h2>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '48px' }}>加载中...</div>
          ) : (
            <Table columns={columns} dataSource={orders} rowKey="id" />
          )}
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        情趣内衣采销平台 ©{new Date().getFullYear()} 版权所有
      </Footer>
    </Layout>
  );
};

export default Order;