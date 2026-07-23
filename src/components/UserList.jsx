import { UserCard } from './UserCard.jsx';

const initialUsers = [
    {
        id: 1,
        name: 'Дин Винчестер',
        age: 41,
        city: 'Лоуренс',
        active: true,
        img: 'https://citaty.info/files/portraits/din-vinchester.jpg'
    },
    {
        id: 2,
        name: 'Сэм Винчестер',
        age: 37,
        city: 'Лоуренс',
        active: true,
        img: 'https://citaty.info/files/portraits/sem-vinchester.jpg'
    },
    {
        id: 3,
        name: 'Кастиэль',
        age: 5000,
        city: 'Небеса',
        active: true,
        img: 'https://i.pinimg.com/564x/6c/1a/0d/6c1a0d507a42ad62a2ece711b401113a.jpg'
    },
    {
        id: 4,
        name: 'Кроули',
        age: 350,
        city: 'Ад',
        active: true,
        img: 'https://i.redd.it/oemlllkkadbd1.jpeg'
    },
    {
        id: 5,
        name: 'Бобби Сингер',
        age: 69,
        city: 'Су-Фолс',
        active: true,
        img: 'https://i.redd.it/8qbc4er00kec1.jpeg'
    },
    {
        id: 6,
        name: 'Мэри Винчестер',
        age: 64,
        city: 'Лоуренс',
        active: true,
        img: 'https://preview.redd.it/mary-winchester-is-equally-as-bad-at-being-a-parent-as-john-v0-engsy7rlfu011.jpg?width=640&crop=smart&auto=webp&s=36f907bc5d08d1a9702ae3c998755c74f9f9b0d7'
    },
    {
        id: 7,
        name: 'Ровена Маклауд',
        age: 350,
        city: 'Шотландия',
        active: true,
        img: 'https://pbs.twimg.com/media/E5o3ikVWQAgyoCw.jpg'
    },
    {
        id: 8,
        name: 'Гавриил',
        age: 5000,
        city: 'Небеса',
        active: false,
        img: 'https://i.pinimg.com/736x/f7/b7/75/f7b77512bf3bfb19e8fcdb5f3993c84f.jpg'
    },
    {
        id: 9,
        name: 'Чак Ширли (Бог)',
        age: 1000000,
        city: 'Весь мир',
        active: true,
        img: 'https://fanfics.me/images/fandoms_heroes/16-1509575316.jpg'
    }
];

export const UserList = () => {
    return (
        <div className="user-list">
            {initialUsers.map((user) => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    );
};