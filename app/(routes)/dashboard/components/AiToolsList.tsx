'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

const AiToolsList = () => {
    const AiTools=[
        {
            name : "AI Products Image",
            desc : "Generate high-quality, professional product images instantly with ai.",
            bannerImage : "/product-image.png"
        },
        {
            name : "AI Products Video",
            desc : "Create engaging product showcasevideos using ai",
            bannerImage : "/product-video.png"
        },
        {
            name : "AI Products With Avatar",
            desc : "Bring your products to life with AI avatars",
            bannerImage : "/product-avatar.png"
        }
    ]
  return (
    <div>
        <h2 className='font-bold text-2xl mb-2'>Creative Ai Tools</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>
            {AiTools.map((tool, index) => (
                <div key={index} className='flex items-center justify-between p-7 bg-zinc-800 rounded-2xl'>
                    <div>
                        <h2 className='font-bold text-2xl text-wrap'>{tool.name}</h2>
                        <p className='opacity-60 mt-2 text-wrap'>{tool.desc}</p>
                        <Button className='mt-4'>Create Now</Button>
                    </div>
                    <Image 
                        src={tool.bannerImage}
                        alt={tool.name}
                        width={300}
                        height={300}
                        className='w-[150px]'
                    />
                </div>
                
            ))}
        </div>
    </div>
  )
}

export default AiToolsList