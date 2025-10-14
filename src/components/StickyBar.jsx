export default function StickyBar({ children }){
  return (
    <div className="fixed left-0 right-0 bottom-0 bg-white border-t p-3">
      {children}
    </div>
  );
}
