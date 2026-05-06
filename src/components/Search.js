<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />

function Search(){
    return(
      <div className="container">
      <div className="search">
            <input type="text" placeholder="Search..." style={{width:"100%",height:"30px",padding: "5px"}} />
             <div className="search_1">
             <i class="fa-solid fa-magnifying-glass fa-lg" style={{color: "rgb(170, 167, 167);"}}></i>  
            </div></div>
      </div> )

      }
    

export default Search