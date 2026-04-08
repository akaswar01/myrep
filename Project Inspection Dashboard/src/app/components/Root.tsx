import { Outlet } from 'react-router';
import { ChatWindow } from './ChatWindow';
import { FloatingChatButton } from './FloatingChatButton';

export function Root() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Outlet />
      <ChatWindow />
      <FloatingChatButton />
    </div>
  );
}
