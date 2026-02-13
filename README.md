# ChatterVerse

This is a multi-user chat system built for a Computer Networks project, using Next.js, Express, Socket.io, and Tailwind CSS.

## Features

- Real-time messaging with WebSockets.
- User authentication with a username.
- Broadcast notifications for users joining and leaving.
- An active user list, updated in real-time.
- A modern, responsive UI inspired by apps like Discord and Slack.

## Getting Started

Follow these steps to get the application running locally.

### 1. Installation

First, install the project dependencies using npm:

```bash
npm install
```

### 2. Run the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This command will start both the Next.js frontend and the Socket.io backend server.

The application will be available at [http://localhost:3000](http://localhost:3000).

### 3. Testing Multi-User Chat

To test the multi-user functionality:

1.  Open your web browser and navigate to `http://localhost:3000`.
2.  Enter a unique username to join the chat.
3.  Open another browser tab or window and navigate to the same address.
4.  Enter a different username.
5.  You can now send messages between the two clients and see them appear in real-time on both screens.

You should see join/leave notifications and the active user list update accordingly.
