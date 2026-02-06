# Facebook RESTful API

Documentation: https://documenter.getpostman.com/view/49047200/2sBXc8p4H6

This project is a RESTful API for a social media platform, inspired by Facebook. It includes functionalities for user management, event creation, group functionalities, discussion threads, photo albums, polls, and ticketing, all integrated with a MySQL database.

## Features

- **User Management**: Create, retrieve, update, and delete user accounts.
- **Event Management**: Create, retrieve, update, and delete events.
- **Group Management**: Create, retrieve, update, and delete groups.
- **Discussion Threads**: Create, retrieve, update, and delete discussion threads.
- **Photo Albums**: Create, retrieve, update, and delete photo albums.
- **Polls**: Create, retrieve, update, and delete polls.
- **Ticketing**: Create, retrieve, update, and delete tickets for events.

## Technologies Used

- Node.js
- Express.js
- MySQL
- Sequelize (for ORM)
- JWT (for authentication)

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd facebook-rest-api
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Create a `.env` file** in the root directory and add your database configuration:
   ```
   DB_HOST=your_database_host
   DB_USER=your_database_user
   DB_PASSWORD=your_database_password
   DB_NAME=your_database_name
   JWT_SECRET=your_jwt_secret
   ```

4. **Run the application**:
   ```
   npm start
   ```

## API Endpoints

### User Routes
- `POST /api/users`: Create a new user
- `GET /api/users/:id`: Retrieve a user by ID
- `PUT /api/users/:id`: Update a user by ID
- `DELETE /api/users/:id`: Delete a user by ID

### Event Routes
- `POST /api/events`: Create a new event
- `GET /api/events/:id`: Retrieve an event by ID
- `PUT /api/events/:id`: Update an event by ID
- `DELETE /api/events/:id`: Delete an event by ID

### Group Routes
- `POST /api/groups`: Create a new group
- `GET /api/groups/:id`: Retrieve a group by ID
- `PUT /api/groups/:id`: Update a group by ID
- `DELETE /api/groups/:id`: Delete a group by ID

### Thread Routes
- `POST /api/threads`: Create a new discussion thread
- `GET /api/threads/:id`: Retrieve a thread by ID
- `PUT /api/threads/:id`: Update a thread by ID
- `DELETE /api/threads/:id`: Delete a thread by ID

### Album Routes
- `POST /api/albums`: Create a new photo album
- `GET /api/albums/:id`: Retrieve an album by ID
- `PUT /api/albums/:id`: Update an album by ID
- `DELETE /api/albums/:id`: Delete an album by ID

### Poll Routes
- `POST /api/polls`: Create a new poll
- `GET /api/polls/:id`: Retrieve a poll by ID
- `PUT /api/polls/:id`: Update a poll by ID
- `DELETE /api/polls/:id`: Delete a poll by ID

### Ticket Routes
- `POST /api/tickets`: Create a new ticket
- `GET /api/tickets/:id`: Retrieve a ticket by ID
- `PUT /api/tickets/:id`: Update a ticket by ID
- `DELETE /api/tickets/:id`: Delete a ticket by ID

## License

This project is licensed under the MIT License.
