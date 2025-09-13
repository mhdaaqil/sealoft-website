'use client'
import { useState } from 'react'
import Button from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { Menu } from 'lucide-react'

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)

  const products = [
    { id: 1, name: 'Elegant Abaya', price: 'LKR 6,500', img: '/abaya.svg' },
    { id: 2, name: 'Classic Shalwar', price: 'LKR 5,200', img: '/shalwar.svg' },
    { id: 3, name: 'Maxi Dress', price: 'LKR 7,800', img: '/maxi.svg' },
    { id: 4, name: 'Trendy Top', price: 'LKR 3,900', img: '/top.svg' },
  ]

  // Put your WhatsApp number here (no +, no spaces). Example: 9471XXXXXXXX
  const whatsappNumber = '94712345678'

  const handleWhatsAppOrder = (productName, price) => {
    const message = `Hello Sealoft, I would like to order the ${productName} (${price}).`
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <div className="font-sans">
      <nav className="flex justify-between items-center p-4 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-indigo-600">Sealoft</h1>
        <div className="hidden md:flex gap-6">
          <a href="#shop" className="hover:text-indigo-600">Shop</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </div>
        <div className="flex gap-4 items-center">
          <Menu className="md:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)} />
        </div>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-4 p-4 bg-white shadow-md md:hidden">
          <a href="#shop" className="hover:text-indigo-600">Shop</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </div>
      )}

      <section className="h-[60vh] bg-[url('/hero.svg')] bg-cover bg-center flex items-center justify-center">
        <div className="bg-black bg-opacity-50 p-6 rounded-2xl text-center text-white">
          <h2 className="text-3xl font-bold mb-3">Elegance in Every Stitch</h2>
          <p className="mb-4">Discover Abayas, Shalwars, Maxis & more from Sealoft</p>
          <a href="#shop">
            <Button className="bg-indigo-600 text-white px-6 py-3 rounded-full">Shop Now</Button>
          </a>
        </div>
      </section>

      <section id="shop" className="p-8 bg-gray-50">
        <h3 className="text-2xl font-bold text-center mb-6">Our Collection</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <Card key={p.id} className="rounded-2xl overflow-hidden shadow-md">
              <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
              <CardContent className="p-4">
                <h4 className="font-semibold text-lg">{p.name}</h4>
                <p className="text-indigo-600 font-bold">{p.price}</p>
                <Button
                  className="mt-3 w-full bg-green-600 text-white rounded-full"
                  onClick={() => handleWhatsAppOrder(p.name, p.price)}
                >
                  Order via WhatsApp
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="p-8 text-center">
        <h3 className="text-2xl font-bold mb-3">About Sealoft</h3>
        <p className="max-w-2xl mx-auto text-gray-600">At Sealoft, we blend traditional Sri Lankan craftsmanship with modern fashion. Our mission is to provide high-quality, elegant clothing for women that celebrates comfort, culture, and style.</p>
      </section>

      <section id="contact" className="p-8 bg-gray-100 text-center">
        <h3 className="text-2xl font-bold mb-3">Contact Us</h3>
        <p>Email: support@sealoft.com | Phone: +94 71 234 5678</p>
        <Button
          className="mt-4 bg-green-600 text-white px-6 py-3 rounded-full"
          onClick={() => {
            window.open(`https://wa.me/${whatsappNumber}?text=Hello Sealoft, I would like to know more about your collection.`, '_blank')
          }}
        >
          Chat on WhatsApp
        </Button>
      </section>

      <footer className="bg-indigo-600 text-white text-center p-4">
        <p>© {new Date().getFullYear()} Sealoft. All rights reserved.</p>
      </footer>
    </div>
  )
}
