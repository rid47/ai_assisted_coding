import '/User.css';

function User({name, avatarUrl}) {
    return (
        <div className="user-card">
            <img src={avatarUrl} alt={`${name}'s avatar`} className="user-avatar" />
            <span className="user-name">{name}</span>
        </div>
    );
}