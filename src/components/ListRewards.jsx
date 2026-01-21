import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet'
import Button from './Button'

export function ListRewards({ listRewards }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className='absolute top-6 right-6'>List rewards</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>List rewards</SheetTitle>
          <SheetDescription className='sr-only'>List rewards</SheetDescription>
        </SheetHeader>
        <table className='w-full border-collapse text-xs sm:text-sm'>
          <thead>
            <tr className='border-b'>
              <th className='px-3 py-2 text-left font-medium text-muted-foreground'>
                Name
              </th>
              <th className='px-3 py-2 text-left font-medium text-muted-foreground'>
                Discount
              </th>
              <th className='px-3 py-2 text-right font-medium text-muted-foreground'>
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {listRewards.length > 0 ? (
              listRewards.map((item) => (
                <tr key={item.id} className='border-b last:border-b-0'>
                  <td className='px-3 py-2'>{item.option}</td>
                  <td className='px-3 py-2'>{item.value}</td>
                  <td className='px-3 py-2 text-right'>{item.amount}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className='px-3 py-6 text-center text-muted-foreground'
                >
                  No reward
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <SheetFooter>
          <SheetClose asChild>
            <Button>Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
