const withTopRatedLabel = (Component) => {
    // Returns a Component that takes props, and return JSX 
    return (props) => {
        return (
            <div className="topRatingCard">
                <span className="topRatingCard__label">Top Rated</span>
                <Component {...props}/>
            </div>
        )
    }
}

export default withTopRatedLabel;