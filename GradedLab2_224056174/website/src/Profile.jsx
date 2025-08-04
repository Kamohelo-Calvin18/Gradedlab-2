
function Profile(props){

    const image = props.image;
    const name = props.name;
    const bio = props.bio;

    return(
        <div className="card-component">
            <img src={image} alt="User Avatar"></img>
            <h3>{name}</h3>
            <p>{bio}</p>
        </div>
    )

}

export default Profile