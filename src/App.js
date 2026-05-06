import Search from "./components/Search";
import Team from "./components/Team";
import girl1 from "./assets/images/girl1.avif"
import girl2 from "./assets/images/girl2.avif"
import girl3 from "./assets/images/girl3.avif"
import boy1 from "./assets/images/boy1.avif"
import boy2 from "./assets/images/boy2.avif"
import boy3 from "./assets/images/boy3.avif"
 var arr= [
    {
        img : girl1,
        myname : "Jessica Koel",
        msg:"Hey Joel, I here to help you out please..."
    },
    {
        img : girl2,
        myname : "Komeial Bolger",
        msg: "I will send you all documents as soon as possible"
    },
     {
        img: girl3,
        myname : "Tamaara Suiale",
        msg:"Are you going to business trip next week"
    },
     {
        img: boy1,
        myname : "Sam Nielson",
        msg:"I suggest to start new business soon"
    },
     {
        img: boy2,
        myname : "Caroline Nexon",
        msg:"We need to start new research center"
    },
     {
        img:boy3,
        myname : "Patrick Koeler",
        msg:"May be yes"
    }
 ]

function App(){
    return(
          <div>
        <Search></Search>
        {
          arr.map(function(item){
            return<Team myname={item.myname} msg={item.msg} img={item.img}></Team>
          })
        }
    </div>
    )
}
export default App