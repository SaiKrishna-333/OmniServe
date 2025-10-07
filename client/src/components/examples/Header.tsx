import Header from '../Header';

export default function HeaderExample() {
  return (
    <div>
      <Header
        cartCount={3}
        onMenuClick={() => console.log('Menu clicked')}
        onCartClick={() => console.log('Cart clicked')}
        onProfileClick={() => console.log('Profile clicked')}
      />
      <div className="p-6">
        <p className="text-muted-foreground">Scroll down to see sticky header behavior...</p>
        <div className="h-[200vh]"></div>
      </div>
    </div>
  );
}
