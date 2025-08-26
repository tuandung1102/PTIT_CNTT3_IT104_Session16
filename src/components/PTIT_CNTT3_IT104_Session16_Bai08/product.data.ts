export interface Product {
  id: number;
  name: string;
  image: string;
  price: string;
  stock: number;
}

export const products: Product[] = [
  { id: 1, name: 'Điện thoại Samsung Galaxy', image: 'https://via.placeholder.com/150?text=Phone+1', price: '20.000.000 đ', stock: 10 },
  { id: 2, name: 'Điện thoại iPhone14 Promax', image: 'https://via.placeholder.com/150?text=Phone+2', price: '20.500.000 đ', stock: 5 },
  { id: 3, name: 'Điện thoại Samsung Galaxy', image: 'https://via.placeholder.com/150?text=Phone+3', price: '21.000.000 đ', stock: 8 },
  { id: 4, name: 'Điện thoại iPhone11 Promax', image: 'https://via.placeholder.com/150?text=Phone+4', price: '21.500.000 đ', stock: 3 },
  { id: 5, name: 'Điện thoại Samsung Galaxy', image: 'https://via.placeholder.com/150?text=Phone+5', price: '22.000.000 đ', stock: 6 },
  { id: 6, name: 'Điện thoại Samsung Galaxy', image: 'https://via.placeholder.com/150?text=Phone+6', price: '22.500.000 đ', stock: 4 },
  { id: 7, name: 'Điện thoại Oppo A9', image: 'https://via.placeholder.com/150?text=Phone+7', price: '23.000.000 đ', stock: 7 },
  { id: 8, name: 'Điện thoại Oppo V5', image: 'https://via.placeholder.com/150?text=Phone+8', price: '23.500.000 đ', stock: 2 },
];