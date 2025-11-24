import React from 'react'
import { Apod } from '../services/api'

type Props = {
  item: Apod
  onClick?: () => void
}

export default function ApodCard({ item, onClick }: Props) {
  return (
    <div className="rounded-lg overflow-hidden bg-gray-900 border border-gray-800 hover:border-gray-700 transition cursor-pointer" onClick={onClick}>
      {item.media_type === 'image' ? (
        <img src={item.url} alt={item.title} className="w-full h-56 object-cover" loading="lazy" />
      ) : (
        <div className="w-full h-56 flex items-center justify-center bg-black text-sm">Video</div>
      )}
      <div className="p-3">
        <div className="text-sm text-gray-400">{item.date}</div>
        <div className="font-semibold line-clamp-2">{item.title}</div>
      </div>
    </div>
  )
}
