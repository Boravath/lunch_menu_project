import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';

interface Category {
  title: string;
  icon: string;
}

interface MenuItem {
  title: string;
  price: number;
  image: string;
  quantity: number; 
}

type PaymentMethod = 'Credit Card' | 'Paylater' | 'Cash Payout';

@Component({
  selector: 'app-lunch-menu',
  imports: [
    MatGridListModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    CommonModule,
  ],
  templateUrl: './lunch-menu.html',
  styleUrl: './lunch-menu.css'
})

export class LunchMenu implements OnInit{
  categories: Category[] = [
    { title: 'Breakfast', icon: 'icons/bread.png' },
    { title: 'Lunch', icon: 'icons/burger.png' },
    { title: 'Dinner', icon: 'icons/cloche.png' },
    { title: 'Soup', icon: 'icons/drink.png' },
    { title: 'Desserts', icon: 'icons/ice-cream.png' },
    { title: 'Side Dish', icon: 'icons/fish.png' },
    { title: 'Appetizer', icon: 'icons/nachos.png' },
    { title: 'Beverages', icon: 'icons/coffee.png' },
  ];

  stock = '12 Menu in Stock';

  menuItems: MenuItem[] = [
    { title: 'Pasta Bolognese', price: 50.5, image: 'images/menu1.jpg', quantity: 0 },
    { title: 'Spicy Fried Chicken', price: 45.7, image: 'images/menu2.jpg', quantity: 0 },
    { title: 'Grilled Steak', price: 80.0, image: 'images/menu3.jpg', quantity: 0 },
    { title: 'Fish and Chips', price: 90.4, image: 'images/menu4.jpg', quantity: 0 },
    { title: 'Beef Bourguignon', price: 75.5, image: 'images/menu5.jpg', quantity: 0 },
    { title: 'Spaghetti Carbonara', price: 35.3, image: 'images/menu6.jpg', quantity: 0 },
    { title: 'Ratatouille', price: 26.7, image: 'images/menu7.jpg', quantity: 0 },
    { title: 'Kimchi Jjigae', price: 45.7, image: 'images/menu8.jpg', quantity: 0 },
    { title: 'Tofu Scramble', price: 85.6, image: 'images/menu9.jpg', quantity: 0 },
  ];

  description = 'Delicious beef lasagna with double chili Delicious beef';

  decrementQuantity(item: MenuItem) {
    this.updateQuantity(item, -1);
  }

  incrementQuantity(item: MenuItem) {
    this.updateQuantity(item, 1);
  }

    updateQuantity(item: MenuItem, change: number) {
    const newQuantity = item.quantity + change;
    
    if (newQuantity >= 0) {
      item.quantity = newQuantity;
      this.updateInvoiceAndTotals();
    }
  }

  taxRate: number = 0.10; 
  invoiceItems: MenuItem[] = [];
  subTotal: number = 0;
  tax: number = 0;
  totalPayment: number = 0;
  
  ngOnInit() {
    this.updateInvoiceAndTotals();
  }

  calculateTotals() {
    this.subTotal = this.invoiceItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.tax = this.subTotal * this.taxRate;
    this.totalPayment = this.subTotal + this.tax;
  }

  updateInvoiceAndTotals() {
    this.invoiceItems = this.menuItems.filter(item => item.quantity > 0);
    this.calculateTotals();
  }

  selectedPaymentMethod: PaymentMethod = 'Credit Card';

  selectPaymentMethod(method: PaymentMethod) {
    this.selectedPaymentMethod = method;
  }
}
