import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box, 
  Tabs, 
  Tab, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemAvatar, 
  Avatar, 
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { Add, Store, ShoppingCart, Chat, Person } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useProducts } from '../contexts/ProductContext';

const Dashboard = () => {
  const { user } = useAuth();
  const { products, addProduct } = useProducts();
  const [tabValue, setTabValue] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    unit: 'per kg',
    category: 'Vegetables',
    available: '',
    image: 'https://images.unsplash.com/photo-1546470427-5c1a7b4a4b4b?w=400'
  });
  const [messages, setMessages] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Load messages and cart from localStorage
    const savedMessages = JSON.parse(localStorage.getItem('farmer-marketplace-messages') || '[]');
    const savedCart = JSON.parse(localStorage.getItem('farmer-marketplace-cart') || '[]');
    setMessages(savedMessages);
    setCart(savedCart);
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleAddProduct = () => {
    addProduct({
      ...newProduct,
      farmer: user.name,
      location: user.location,
      farmerId: user.id
    });
    setOpenDialog(false);
    setNewProduct({
      name: '',
      description: '',
      price: '',
      unit: 'per kg',
      category: 'Vegetables',
      available: '',
      image: 'https://images.unsplash.com/photo-1546470427-5c1a7b4a4b4b?w=400'
    });
  };

  const userProducts = products.filter(p => p.farmerId === user?.id);
  const userMessages = messages.filter(m => m.farmerId === user?.id || m.buyerId === user?.id);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {user?.name}! Manage your products and interactions.
        </Typography>
      </Box>

      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab icon={<Store />} label="My Products" />
            <Tab icon={<ShoppingCart />} label="My Cart" />
            <Tab icon={<Chat />} label="Messages" />
            <Tab icon={<Person />} label="Profile" />
          </Tabs>
        </Box>

        <CardContent>
          {/* My Products Tab */}
          {tabValue === 0 && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">My Products</Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setOpenDialog(true)}
                >
                  Add Product
                </Button>
              </Box>

              <Grid container spacing={3}>
                {userProducts.length === 0 ? (
                  <Grid item xs={12}>
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <Typography variant="h6" color="text.secondary">
                        No products yet
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        Start by adding your first product
                      </Typography>
                      <Button variant="contained" onClick={() => setOpenDialog(true)}>
                        Add Product
                      </Button>
                    </Box>
                  </Grid>
                ) : (
                  userProducts.map((product) => (
                    <Grid item xs={12} sm={6} md={4} key={product.id}>
                      <Card>
                        <Box
                          component="img"
                          sx={{ width: '100%', height: 200, objectFit: 'cover' }}
                          src={product.image}
                          alt={product.name}
                        />
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            {product.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" paragraph>
                            {product.description}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" color="primary">
                              PKR {Math.round(product.price * 270)} {product.unit}
                            </Typography>
                            <Chip label={product.category} size="small" />
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            Available: {product.available} {product.unit}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                )}
              </Grid>
            </Box>
          )}

          {/* My Cart Tab */}
          {tabValue === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Shopping Cart
              </Typography>
              {cart.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="text.secondary">
                    Your cart is empty
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Add some products to get started
                  </Typography>
                </Box>
              ) : (
                <List>
                  {cart.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemAvatar>
                        <Avatar src={item.image} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={item.name}
                        secondary={`${item.quantity} x PKR ${Math.round(item.price * 270)} ${item.unit}`}
                      />
                      <Typography variant="h6">
                        PKR {(item.price * item.quantity * 270).toFixed(0)}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>
          )}

          {/* Messages Tab */}
          {tabValue === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Messages
              </Typography>
              {userMessages.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="text.secondary">
                    No messages yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Start a conversation with farmers or buyers
                  </Typography>
                </Box>
              ) : (
                <List>
                  {userMessages.map((message) => (
                    <ListItem key={message.id}>
                      <ListItemAvatar>
                        <Avatar>
                          <Person />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={message.buyerId === user?.id ? message.farmerName : message.buyerName}
                        secondary={message.message}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {new Date(message.timestamp).toLocaleDateString()}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>
          )}

          {/* Profile Tab */}
          {tabValue === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Profile Information
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Name
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {user?.name}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {user?.email}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Account Type
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {user?.userType}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Location
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {user?.location}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Phone
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {user?.phone}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Add Product Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Product Name"
            fullWidth
            variant="outlined"
            value={newProduct.name}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            variant="outlined"
            value={newProduct.description}
            onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
          />
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                margin="dense"
                label="Price"
                type="number"
                fullWidth
                variant="outlined"
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                margin="dense"
                label="Unit"
                fullWidth
                variant="outlined"
                value={newProduct.unit}
                onChange={(e) => setNewProduct({...newProduct, unit: e.target.value})}
              />
            </Grid>
          </Grid>
          <FormControl fullWidth margin="dense">
            <InputLabel>Category</InputLabel>
            <Select
              value={newProduct.category}
              label="Category"
              onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
            >
              <MenuItem value="Vegetables">Vegetables</MenuItem>
              <MenuItem value="Fruits">Fruits</MenuItem>
              <MenuItem value="Grains">Grains</MenuItem>
              <MenuItem value="Dairy">Dairy</MenuItem>
              <MenuItem value="Meat">Meat</MenuItem>
              <MenuItem value="Herbs">Herbs</MenuItem>
            </Select>
          </FormControl>
          <TextField
            margin="dense"
            label="Available Quantity"
            type="number"
            fullWidth
            variant="outlined"
            value={newProduct.available}
            onChange={(e) => setNewProduct({...newProduct, available: e.target.value})}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleAddProduct} variant="contained">
            Add Product
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Dashboard;
