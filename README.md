# Blog Backend API

REST API server for Blog Management System with Socket.io real-time features.

## Features

- JWT authentication with refresh tokens
- Role-based access control (Admin/Author)
- File upload for post images
- Real-time updates with Socket.io
- Input validation with Joi
- MongoDB text search
- Pagination & filtering
- Post statistics aggregation

## Installation

```bash
npm install
```

## Environment Variables

Create `.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/blog_assessment
JWT_SECRET=your-super-secret-key
JWT_REFRESH_SECRET=your-refresh-secret-key
PORT=5000
CLIENT_URL=http://localhost:3000
```

## Running

```bash
# Production
npm start

# Development with nodemon
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token

### Posts
- `GET /api/posts` - Get published posts (public)
- `GET /api/posts/my` - Get user's posts (auth)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (auth)
- `PUT /api/posts/:id` - Update post (owner/admin)
- `DELETE /api/posts/:id` - Delete post (owner/admin)
- `PATCH /api/posts/:id/status` - Update status (owner/admin)

### Comments
- `GET /api/posts/:postId/comments` - Get comments
- `POST /api/posts/:postId/comments` - Add comment (auth)

### Stats
- `GET /api/stats/posts` - Get statistics (admin only)

### Upload
- `POST /api/upload/post-image` - Upload image (auth)

## Socket.io Events

### Server Events
- `new-comment` - Broadcasted when new comment added

### Client Events
- `join-post` - Join a post room for updates
- `leave-post` - Leave a post room

## Project Structure

```
backend/
├── models/           # Mongoose models
├── controllers/      # Request handlers
├── services/         # Business logic
├── routes/           # API routes
├── middleware/       # Express middleware
├── uploads/          # Uploaded files
└── server.js         # Entry point
```

## Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'admin' | 'author',
  refreshToken: String,
  timestamps: true
}
```

### Post
```javascript
{
  title: String,
  content: String,
  image: String,
  author: ObjectId (ref: User),
  status: 'draft' | 'published',
  tags: [String],
  timestamps: true
}
```

### Comment
```javascript
{
  content: String,
  author: ObjectId (ref: User),
  post: ObjectId (ref: Post),
  timestamps: true
}
```

## Security

- Passwords hashed with bcryptjs (10 rounds)
- JWT tokens with expiry
- Refresh token rotation
- Role-based middleware
- Input validation
- File upload validation
- CORS configured
