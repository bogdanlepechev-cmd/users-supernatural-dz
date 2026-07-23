import { UserList } from './components/UserList';
import { Typography } from 'antd';
import './index.css';

const { Title } = Typography;

function App() {
  return (
    <div className="app-container">
      <Title style={{color: '#fff'}} className="app-title">
        Список активных пользователей
      </Title>
      <UserList />
    </div>
  );
}

export default App;