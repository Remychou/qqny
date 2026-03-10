import React from 'react';
import { useSelector } from 'react-redux';
import { Layout, Card, Button, Table, message } from 'antd';
import { EditOutlined } from '@ant-design/icons';

const { Content, Footer } = Layout;

const Consumer = () => {
  const { user } = useSelector(state => state.auth);

  // 模拟收货地址数据
  const [addresses, setAddresses] = React.useState([
    {
      id: 1,
      name: '张三',
      phone: '13800138000',
      address: '北京市朝阳区建国路88号',
      isDefault: true,
    },
    {
      id: 2,
      name: '李四',
      phone: '13900139000',
      address: '上海市浦东新区张江高科技园区',
      isDefault: false,
    },
  ]);

  // 处理编辑个人信息
  const handleEditProfile = () => {
    message.success('个人信息编辑成功');
    // 这里可以添加编辑个人信息逻辑
  };

  // 处理添加收货地址
  const handleAddAddress = () => {
    message.success('收货地址添加成功');
    // 这里可以添加添加收货地址逻辑
  };

  // 处理编辑收货地址
  const handleEditAddress = (addressId) => {
    message.success('收货地址编辑成功');
    // 这里可以添加编辑收货地址逻辑
  };

  // 表格列配置
  const addressColumns = [
    {
      title: '收货人',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '收货地址',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: '默认地址',
      dataIndex: 'isDefault',
      key: 'isDefault',
      render: (isDefault) => (isDefault ? '是' : '否'),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button icon={<EditOutlined />} onClick={() => handleEditAddress(record.id)}>
          编辑
        </Button>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2>个人中心</h2>
            <Button type="primary" icon={<EditOutlined />} onClick={handleEditProfile}>
              编辑个人信息
            </Button>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <Card title="个人信息" style={{ marginBottom: '24px' }}>
              <p>用户名: {user?.username}</p>
              <p>用户ID: {user?.id}</p>
              <p>角色: {user?.role === 'consumer' ? '消费者' : '商家'}</p>
              <p>联系方式: 13800138000</p>
            </Card>
          </div>

          <div>
            <Card
              title="收货地址管理"
              extra={<Button type="primary" onClick={handleAddAddress}>添加收货地址</Button>}
            >
              <Table columns={addressColumns} dataSource={addresses} rowKey="id" />
            </Card>
          </div>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        情趣内衣采销平台 ©{new Date().getFullYear()} 版权所有
      </Footer>
    </Layout>
  );
};

export default Consumer;