import React from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import Button from './Button'

const PrizeModal = ({ open, onOpenChange, content }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className='text-center'>Congratulation</DialogTitle>
          <DialogDescription className='text-center'>
            You have received: {content}
          </DialogDescription>
        </DialogHeader>
        <Button onClick={() => onOpenChange(false)} className='mx-auto'>
          Close
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default PrizeModal
