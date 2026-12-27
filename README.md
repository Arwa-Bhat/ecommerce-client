# E-Commerce Frontend

A modern and responsive e-commerce frontend application developed using React.js. The application provides a complete shopping experience with product browsing, category navigation, user authentication, shopping cart and administrative controls, with integration to a RESTful backend API.

## Overview

This project is the frontend component of a full-stack e-commerce application. It is built using React.js with a component-based architecture and communicates with a separate ASP.NET Core Web API backend through RESTful APIs.

The application supports both customer and administrative functionality. Customers can browse products, manage their cart, while administrators can manage products, categories, inventory, and other application data through administrative controls.

## Features

### Customer Features

- User registration and login
- JWT-based authentication
- Product listing and product details
- Category-based product browsing
- Shopping cart management
- Add, update, and remove cart items
- Product stock availability
- Dynamic category navigation
- Form handling and validation
- Responsive user interface
- Protected routes

### Admin Features

- Admin authentication and authorization
- Role-based access control
- Admin dashboard
- Product management
- Add new products
- Update existing products
- Delete products
- Category management
- Add and update categories
- Delete categories
- Inventory and stock management
- Product availability management
- Administrative access to application data

## Technology Stack

### Frontend

- React.js
- JavaScript (ES6+)
- React Router
- Axios
- React Hook Form
- Context API
- Tailwind CSS
- HTML5
- CSS3

### Backend Integration

- ASP.NET Core Web API
- RESTful APIs
- JWT Authentication
- Role-based authorization

### Database

- Microsoft SQL Server
- Entity Framework Core

### Development Tools

- Vite
- Visual Studio Code
- Git
- GitHub
- Postman

## Application Architecture

The frontend follows a component-based architecture and communicates with the backend through RESTful APIs.

```text
                    React.js Frontend
                           |
             -----------------------------
             |                           |
        Customer UI                 Admin UI
             |                           |
             -------- REST API -----------
                           |
                           v
                 ASP.NET Core Web API
                           |
                           v
                  Entity Framework Core
                           |
                           v
                  Microsoft SQL Server

