import SectionHeading from './ui/SectionHeading.jsx'
import CollectionCard from './CollectionCard.jsx'
import { collections } from './brandData.js'

export default function CollectionsPanel() {
  return (
    <section className="collections-panel" id="collections">
      <SectionHeading eyebrow="Collections" title="Designed to feel effortless." />
      <div className="collection-grid">
        {collections.map((collection) => (
          <CollectionCard
            key={collection.title}
            title={collection.title}
            description={collection.description}
          />
        ))}
      </div>
    </section>
  )
}
