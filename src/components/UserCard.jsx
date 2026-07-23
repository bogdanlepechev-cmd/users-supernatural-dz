import { Card, Avatar, Tag, Typography, Badge, Tooltip } from 'antd';
import { EnvironmentOutlined, PhoneOutlined, MailOutlined, HeartOutlined } from '@ant-design/icons';
import { getAgePlural } from '../helper/age.js';

const { Text } = Typography;
export const UserCard = (props) => {
    const user = props.user;
    const { name, age, city, active, img } = user;
    if (!active) {
        return null;
    }
    return (
        <Card
            className="user-card"
            variant="borderless"
            cover={
                <div className="user-card-cover-wrapper">
                    <img alt={name} src={img} className="user-card-img" />
                    <div className="status-badge">
                        <Badge status="processing" color="#52c41a" text={<Text strong style={{ color: '#52c41a' }}>В сети</Text>} />
                    </div>
                </div>
            }
            actions={[
                <Tooltip title="Позвонить">
                    <PhoneOutlined key="phone" style={{ fontSize: '18px' }} />
                </Tooltip>,
                <Tooltip title="Написать">
                    <MailOutlined key="mail" style={{ fontSize: '18px' }} />
                </Tooltip>,
                <Tooltip title="В избранное">
                    <HeartOutlined key="heart" style={{ fontSize: '18px', color: '#ff4d4f' }} />
                </Tooltip>,
            ]}
        >
            <Card.Meta
                avatar={
                    <Avatar
                        size={46}
                        src={img}
                        style={{ border: '3px solid #1677ff' }}
                    />
                }
                title={
                    <h2 style={{ fontSize: 20 }}>
                        {name}
                    </h2>
                }
                description={
                    <div className="card-info-container">
                        <div className="info-row">
                            <Tag color="blue" style={{ borderRadius: '12px', fontSize: 16 }}>
                                {age} {getAgePlural(age)}
                            </Tag>
                        </div>

                        <div className="info-row">
                            <EnvironmentOutlined style={{ color: '#ff4d4f' }} />
                            <Text type="secondary">{city}</Text>
                        </div>
                    </div>
                }
            />
        </Card>
    );
};