import { useAuth } from "../store/auth"

export const Service = ()=> {

    const {services} = useAuth();
    console.log("services:", services);

    return (
        <section className="section-services">
            <div className="container">
                <h1 className="main-heading">Services</h1>
            </div>

            <div className="container grid grid-three-cols">
                {services.map((currElem,index) => {

                    const{provider,price,service,description} = currElem;

                    return(
                        <div className="card" key ={service._id}>
                    <div className="card-img">
                        <img src="/images/services.png" alt="our services info" width ="200"  />
                    </div>
                    <div className="card-details" key = {index}>
                        <div className="grid grid-two-cols">
                            <p>{provider}</p>
                            <p>{price}</p>
                            <div>
                                <h2>{service}</h2>
                                <p>{description}</p>
                            </div>
                        </div>
                    </div>
                </div>
                    )
                    
                })}
                
            </div>
        </section>
    )
}