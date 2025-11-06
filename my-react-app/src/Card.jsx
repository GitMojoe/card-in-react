import profilePic from './assets/cropped-v6.jpg'
function Card(){

    return (
        <div className="card">
            <img clasName="card-img" src={profilePic} alt="profile pic" />
            <h1 className="card-name">Justice Bandoh</h1>
            <p className="card-bio">Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, modi?</p>
        </div>
    );
}

export default Card