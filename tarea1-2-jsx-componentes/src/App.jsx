import { useState } from 'react'

// Bloque 1
import ProfileCard from './components/bloque1/ProfileCard'
import Footer from './components/bloque1/Footer'
import Header from './components/bloque1/Header'
import CustomButton from './components/bloque1/CustomButton'
import RegisterForm from './components/bloque1/RegisterForm'
import Navbar from './components/bloque1/Navbar'
import ShoppingList from './components/bloque1/ShoppingList'
import StatusAlert from './components/bloque1/StatusAlert'
import IconBadge from './components/bloque1/IconBadge'
import CommentBody from './components/bloque1/CommentBody'

// Bloque 2
import HeaderNav from './components/bloque2/HeaderNav'
import ProductGrid from './components/bloque2/ProductGrid'
import DashboardLayout from './components/bloque2/DashboardLayout'
import UserCard from './components/bloque2/UserCard'
import PricingTable from './components/bloque2/PricingTable'
import MasonryFeed from './components/bloque2/MasonryFeed'
import ModalDialog from './components/bloque2/ModalDialog'
import Timeline from './components/bloque2/Timeline'
import CheckoutForm from './components/bloque2/CheckoutForm'
import AnalyticsDashboard from './components/bloque2/AnalyticsDashboard'

function Exercise({ number, title, children }) {
  return (
    <section className="exercise">
      <h2>{number}. {title}</h2>
      {children}
    </section>
  )
}

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const showAlert = () => alert('¡Botón pulsado!')

  return (
    <div className="app">
      <h1>Componentes JSX</h1>

      <h1>Bloque 1: fundamentos</h1>
      <Exercise number={1} title="ProfileCard"><ProfileCard /></Exercise>
      <Exercise number={2} title="Footer"><Footer /></Exercise>
      <Exercise number={3} title="Header">
        <Header title="Mi sitio" subtitle="Un subtítulo pasado por props" />
      </Exercise>
      <Exercise number={4} title="CustomButton">
        <CustomButton onClick={showAlert}>Enviar</CustomButton>
      </Exercise>
      <Exercise number={5} title="RegisterForm"><RegisterForm /></Exercise>
      <Exercise number={6} title="Navbar"><Navbar /></Exercise>
      <Exercise number={7} title="ShoppingList"><ShoppingList /></Exercise>
      <Exercise number={8} title="StatusAlert">
        <StatusAlert isSuccess={true} />
        <br />
        <StatusAlert isSuccess={false} />
      </Exercise>
      <Exercise number={9} title="IconBadge"><IconBadge /></Exercise>
      <Exercise number={10} title="CommentBody">
        <CommentBody html="<p>Texto con <strong>formato</strong> y <em>cursiva</em></p>" />
      </Exercise>

      <h1>Bloque 2: maquetación</h1>
      <Exercise number={11} title="HeaderNav"><HeaderNav /></Exercise>
      <Exercise number={12} title="ProductGrid"><ProductGrid /></Exercise>
      <Exercise number={13} title="DashboardLayout">
        <DashboardLayout>
          <h3>Contenido principal</h3>
          <p>Este texto llega al layout mediante la prop children.</p>
        </DashboardLayout>
      </Exercise>
      <Exercise number={14} title="UserCard">
        <UserCard isOnline={true} />
        <br />
        <UserCard name="Marcos Ruiz" bio="Desarrollador backend." isOnline={false} />
      </Exercise>
      <Exercise number={15} title="PricingTable"><PricingTable /></Exercise>
      <Exercise number={16} title="MasonryFeed"><MasonryFeed /></Exercise>
      <Exercise number={17} title="ModalDialog">
        <CustomButton onClick={() => setModalOpen(true)}>Abrir modal</CustomButton>
        <ModalDialog isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Diálogo centrado">
          <p>Contenido del modal.</p>
        </ModalDialog>
      </Exercise>
      <Exercise number={18} title="Timeline"><Timeline /></Exercise>
      <Exercise number={19} title="CheckoutForm"><CheckoutForm /></Exercise>
      <Exercise number={20} title="AnalyticsDashboard"><AnalyticsDashboard /></Exercise>
    </div>
  )
}

export default App
