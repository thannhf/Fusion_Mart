import React from 'react'

const ProductDescription = () => {
  return (
    <div className='max-padd-container mt-20'>
        <div className='flex gap-3 mb-4'>
            <button className='btn-dark rounded-sm !text-xs !py-[6px] w-36'>Description</button>
            <button className='btn-outline rounded-sm !text-xs !py-[6px] w-36'>Care Guide</button>
            <button className='btn-outline rounded-sm !text-xs !py-[6px] w-36'>Size Guide</button>
        </div>
        <div className='flex flex-col pb-16'>
            <p className='text-sm'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo at cupiditate veritatis iusto. Debitis laudantium accusantium voluptate asperiores error rem aperiam!</p>
            <p className='text-sm'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloremque at numquam repudiandae ipsum magnam, veritatis facilis atque unde nobis non! Porro consequuntur, cupiditate doloribus iusto asperiores perspiciatis praesentium unde deleniti eum.</p>
        </div>
    </div>
  )
}

export default ProductDescription