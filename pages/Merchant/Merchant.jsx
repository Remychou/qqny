import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Layout, Card, Button, Table, Input, Form, message, Tabs, Modal, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';

const { Content, Footer } = Layout;
const { Search } = Input;
const { TabPane } = Tabs;
const { Option } = Select;

const Merchant = () => {
  const { user } = useSelector(state => state.auth);
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('finished');

  // 模拟商品数据 - 成品内衣套装
  const [finishedProducts, setFinishedProducts] = useState([
    {
      id: 1,
      name: '情趣内衣套装',
      price: 199,
      stock: 100,
      description: '性感蕾丝材质，舒适透气',
    },
    {
      id: 2,
      name: '情趣睡衣',
      price: 129,
      stock: 50,
      description: '丝质面料，柔软亲肤',
    },
  ]);

  // 模拟商品数据 - 原材料
  const [materials, setMaterials] = useState([
    {
      id: 1,
      name: '蕾丝面料',
      price: 50,
      stock: 500,
      description: '优质蕾丝，柔软舒适',
    },
    {
      id: 2,
      name: '丝质面料',
      price: 80,
      stock: 300,
      description: '高档丝质，手感顺滑',
    },
  ]);

  // 模拟商品数据 - 代加工
  const [processingServices, setProcessingServices] = useState([
    {
      id: 1,
      name: '情趣内衣定制',
      price: 299,
      stock: 100,
      description: '根据客户需求定制情趣内衣',
    },
    {
      id: 2,
      name: '批量加工',
      price: 199,
      stock: 50,
      description: '大批量情趣内衣加工服务',
    },
  ]);

  // 处理添加商品
  const handleAddProduct = (category) => {
    message.success(`${category}添加成功`);
    // 这里可以添加添加商品逻辑
  };

  // 处理编辑商品
  const handleEditProduct = (productId, category) => {
    message.success(`${category}编辑成功`);
    // 这里可以添加编辑商品逻辑
  };

  // 处理删除商品
  const handleDeleteProduct = (productId, category) => {
    message.success(`${category}删除成功`);
    // 这里可以添加删除商品逻辑
  };

  // 处理搜索
  const handleSearch = (value) => {
    console.log('搜索:', value);
    // 这里可以添加搜索逻辑
  };

  // 处理上架产品
  const handleUploadProduct = () => {
    setIsModalVisible(true);
  };

  // 处理确认上架
  const handleConfirmUpload = () => {
    setIsModalVisible(false);
    let categoryName = '';
    switch (selectedCategory) {
      case 'finished':
        categoryName = '成品内衣套装';
        break;
      case 'materials':
        categoryName = '原材料';
        break;
      case 'processing':
        categoryName = '代加工';
        break;
      default:
        categoryName = '商品';
    }
    message.success(`开始上架${categoryName}`);
    // 这里可以添加上架商品的逻辑
  };

  // 表格列配置
  const columns = (category) => [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `¥${price}`,
    },
    {
      title: '库存',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <div>
          <Button icon={<EditOutlined />} onClick={() => handleEditProduct(record.id, category)} style={{ marginRight: '8px' }}>
            编辑
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDeleteProduct(record.id, category)}>
            删除
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2>商家中心</h2>
            <div style={{ display: 'flex', gap: '16px' }}>
              <Button type="primary" icon={<UploadOutlined />} onClick={handleUploadProduct}>
                上架产品
              </Button>
              <Search placeholder="搜索商品" onSearch={handleSearch} style={{ width: 300 }} />
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <Card title="商家信息" style={{ marginBottom: '24px' }}>
              <p>商家名称: {user?.username}</p>
              <p>商家ID: {user?.id}</p>
              <p>联系方式: 13800138000</p>
            </Card>
          </div>

          <div>
            <Tabs defaultActiveKey="finished" style={{ marginBottom: '24px' }}>
              <TabPane tab="成品内衣套装" key="finished">
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                  <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddProduct('成品内衣套装')}>
                    添加商品
                  </Button>
                </div>
                <Table columns={columns('成品内衣套装')} dataSource={finishedProducts} rowKey="id" />
              </TabPane>
              <TabPane tab="原材料" key="materials">
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                  <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddProduct('原材料')}>
                    添加原材料
                  </Button>
                </div>
                <Table columns={columns('原材料')} dataSource={materials} rowKey="id" />
              </TabPane>
              <TabPane tab="代加工" key="processing">
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                  <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddProduct('代加工')}>
                    添加服务
                  </Button>
                </div>
                <Table columns={columns('代加工')} dataSource={processingServices} rowKey="id" />
              </TabPane>
            </Tabs>
          </div>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        情趣内衣采销平台 ©{new Date().getFullYear()} 版权所有
      </Footer>

      {/* 上架产品模态框 */}
      <Modal
        title="上架产品"
        open={isModalVisible}
        onOk={handleConfirmUpload}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="category"
            label="产品类型"
            rules={[{ required: true, message: '请选择产品类型!' }]}
          >
            <Select
              value={selectedCategory}
              onChange={setSelectedCategory}
              placeholder="选择产品类型"
            >
              <Option value="finished">成品内衣套装</Option>
              <Option value="materials">原材料</Option>
              <Option value="processing">代加工</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="name"
            label="产品名称"
            rules={[{ required: true, message: '请输入产品名称!' }]}
          >
            <Input placeholder="请输入产品名称" />
          </Form.Item>
          <Form.Item
            name="price"
            label="价格"
            rules={[{ required: true, message: '请输入价格!' }]}
          >
            <Input type="number" placeholder="请输入价格" />
          </Form.Item>
          <Form.Item
            name="stock"
            label="库存"
            rules={[{ required: true, message: '请输入库存!' }]}
          >
            <Input type="number" placeholder="请输入库存" />
          </Form.Item>
          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true, message: '请输入描述!' }]}
          >
            <Input.TextArea rows={4} placeholder="请输入产品描述" />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default Merchant;