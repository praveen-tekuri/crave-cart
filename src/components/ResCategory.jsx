import ResCategoryContent from "./ResCategoryContent"

const ResCategory = ({category, showIndex, handleShowIndex}) => {
  return (
    <div className="resCardMenu__accordion">
        <div className="resCardMenu__accordion--heading">
            <h3 onClick={handleShowIndex}>
                <span>{category.title} {category.itemCards.length}</span>
                <span> {showIndex ? "⬇️" : "⬆️"} </span>
            </h3>
        </div>
        {showIndex && (
            <div className="resCardMenu__accordion--content">
                <ResCategoryContent itemCards={category.itemCards}/>
            </div>
        )}
    </div>
  )
}

export default ResCategory