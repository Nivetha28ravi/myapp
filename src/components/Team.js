
function Team(props){
    return(
        <div className="container">

        <div className="team">
         <img src={props.img} alt="" />
    
        <div className="team__1">
            <h1 className="team_h1">{props.myname}</h1>
            <p className="team_p">{props.msg}</p>
            </div>
    </div>
    <div className="team_1">
        <p className="team_p1">21:28</p>
        <p className="team_p2">⭐</p>
    </div>
    </div>
    )
} 

export default Team