import { NavLink } from "react-router-dom"

// Nav link aneadhi manam button pai click chesthe aa particulor page ki direct avutundhi....

export const PageNtFound = () => {
    return(
        <>
        <section id="error-page">
            <div className="content">
                <h2 className="header">404</h2>
                <h4>Sorry! Page Not Found</h4>
                <p>
                    Oops! It seems like the page you are trying to access is dosen't exist.If you believe there is an issue feel free to contact us! we will look forward!
                </p>
                <div className="btns">
                    <NavLink to="/">return home</NavLink>
                    <NavLink to="/contact">report problem</NavLink>
                </div>
            </div>
        </section>
        </>
    )
}