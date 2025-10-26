import React from 'react'

function useHandler() {
  const denominationHandler = (e,setCustomValue,setCartValue,cartValue) => {
    const selectedValue = e.target.value;
    if (selectedValue === 'custom') {
      setCustomValue(true);
    } else {
       setCartValue({
        ...cartValue,
        denomination: selectedValue,
      });
    }
  }

  return { denominationHandler }
}

export default useHandler