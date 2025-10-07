import { Link } from '@tanstack/react-router'
import { ArrowLeft, Search } from 'lucide-react'

export default function Header() {
  return (
    <div className='flex justify-between bg-[#282828] items-center h-12 px-4'>
      <ArrowLeft color='white' />
      <h1 className='text-white'>Settings</h1>
      <Search color='white' />
    </div>
  )
}
