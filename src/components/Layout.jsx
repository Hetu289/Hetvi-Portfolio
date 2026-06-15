import React from 'react'
import HeaderApp from './HeaderApp'
import BannerApp from './BannerApp'
import ContentApp from './ContentApp'

export default function Layout() {
  return (
    <div className="font-sans">
      <HeaderApp />
      <main className="pt-20">
        <BannerApp />
        <ContentApp />
      </main>
    </div>
  )
}
