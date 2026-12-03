import { useState } from "react"
import ResCategoryContent from "./ResCategoryContent"

const ResCategory = ({category}) => {
  const [show, setShow] = useState(false);
  const handleShowAccordion = () => setShow((prev) => !prev);
  console.log(show);
  return (
    <div className="resCardMenu__accordion">
        <div className="resCardMenu__accordion--heading">
            <h3 onClick={handleShowAccordion}>
                <span>{category.title} {category.itemCards.length}</span>
                <span> ⬇️ </span>
            </h3>
        </div>
        {show && (
            <div className="resCardMenu__accordion--content">
                <ResCategoryContent itemCards={category.itemCards}/>
            </div>)
        }
    </div>
  )
}

export default ResCategory