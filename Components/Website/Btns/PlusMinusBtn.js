import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

export default function PlusMinusBtn(porps) {
  const [btn, setBtn] = useState(1);

  useEffect(() => {
    porps.setCount(btn);

    if (porps.changeCount) {
      porps.changeCount(porps.id, btn);
    }
  }, [btn]);

  useEffect(() => {
    if (porps.count) {
      setBtn(porps.count);
    }
  }, [porps.count]);

  return (
    <div className="input-group d-flex align-items-center gap-2">
      <span
        className="input-group-btn"
        onClick={(e) => {
          if (btn > 0) {
            setBtn((prev) => prev - 1);
          } else {
            setBtn(0);
          }
        }}
      >
        <button
          type="button"
          className="btn btn-danger btn-number"
          data-type="minus"
          data-field="quant[2]"
        >
          <FontAwesomeIcon icon={faMinus} />
        </button>
      </span>
      <div className="">
        <input
          type="number"
          name="quant[2]"
          className="form-control input-number"
          min={1}
          max={100}
          value={btn}
          onChange={(e) => {
            if (e.target.value > 0) {
              setBtn(e.target.value);
            } else {
              setBtn(0);
            }
          }}
        />
      </div>
      <span
        className="input-group-btn"
        onClick={() => setBtn((prev) => ++prev)}
      >
        <button
          type="button"
          className="btn btn-success btn-number"
          data-type="plus"
          data-field="quant[2]"
        >
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </span>
    </div>
  );
}
