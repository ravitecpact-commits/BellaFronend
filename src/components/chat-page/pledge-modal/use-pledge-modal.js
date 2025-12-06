import React, { useEffect, useLayoutEffect, useState } from 'react'
import { getLocalStorage } from '../../../lib/utils'

const usePledgeModal = ({ isUserLoggedIn }) => {
  const [showPledgeModal, setShowPledgeModal] = useState(false)
  const [currentShowCount, setCurrentShowCount] = useState(getLocalStorage("current-show-countv2") ?? 0)

  console.log({ isUserLoggedIn })

  useLayoutEffect(() => {
    const isPledgeModalComplete = getLocalStorage('pledge-modal-completev2')
    if (isPledgeModalComplete) {
      setShowPledgeModal(false)
    }
  }, [])

  const onPledgeModalClose = (final) => {
    setShowPledgeModal(false)
    // debugger;
    if(final) return
    if (currentShowCount === 0) {
      setCurrentShowCount(currentShowCount + 1)
      localStorage.setItem('current-show-countv2', currentShowCount)
      setTimeout(() => {
        setShowPledgeModal(true)
      }, 1000 * 60 * 2)
    } else if (currentShowCount === 1) {
      setCurrentShowCount(currentShowCount + 1)
      localStorage.setItem('current-show-countv2', currentShowCount)
      setTimeout(() => {
        setShowPledgeModal(true)
      }, 1000 * 60 * 3)
    } else {
      // localStorage.setItem('current-show-countv2', 3)
      localStorage.setItem('pledge-modal-completev2', true)
    }
  }

  useEffect(() => {
    if(isUserLoggedIn && isUserLoggedIn !== 'false' && !getLocalStorage('pledge-modal-completev2')) onPledgeModalClose()
  }, [isUserLoggedIn])

  return {
    showPledgeModal,
    onPledgeModalClose: onPledgeModalClose,
  }
}

export default usePledgeModal
