import CameraCard from './CameraCard'

export default function CameraGrid({ cameras, selectedId, onSelect, cols = 3 }) {
  const gridClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
  }[cols] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className={'grid w-full ' + gridClass + ' gap-3'}>
      {cameras.map((cam) => (
        <CameraCard
          key={cam.id}
          camera={cam}
          selected={selectedId === cam.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
