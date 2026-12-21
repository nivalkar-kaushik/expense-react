import { formatRupees } from '../utils/format.js'
import './TotalBox.css'

// Shows the total of the expenses on screen, and how many are shown.
function TotalBox({ total, shownCount, allCount }) {
  return (
    <div className="total">
      <div>
        <div>Total</div>
        <div className="total__count">
          {shownCount === allCount
            ? `${allCount} expenses`
            : `Showing ${shownCount} of ${allCount} expenses`}
        </div>
      </div>
      <span>{formatRupees(total)}</span>
    </div>
  )
}

export default TotalBox
