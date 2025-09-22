import { Link } from 'react-router'
import { useCategories } from '../../functions/Function'
import type { CategoryElement } from '../../interface/Interfaces'

export default function Home() {
  const { states } = useCategories()

  if (states.error) {
    return (
      <>
        <p>Couldn´t load Categories</p>
      </>
    )
  }

  if (states.loading) {
    return (
      <>
        <p>Loading...</p>
      </>
    )
  }
  return (
    <div className=" flex flex-col gap-10">
      <h2 className="text-5xl text-[var(--mint)] font-light text-nowrap">
        Or go through our categories
      </h2>
      <div className="grid grid-cols-3 gap-5 ">
        {states.categories.map((categorie: CategoryElement) => (
          // ! Styling der verschiedenen Kategorie Farben mit variable
          //       const bgColor =
          // idx % 2 === 0 ? 'bg-[var(--mint)]' : 'bg-[var(--sage)]'
          <Link
            key={categorie.idCategory}
            to={`/category/${categorie.strCategory}`}
            // ! Styling der verschiedenen Kategorie Farben mit Tailwind
            className="
         rounded-2xl p-4 flex flex-col items-center
        even:bg-[var(--mint)] odd:bg-[var(--sage)]
      "
          >
            <h3 className="text-white text-2xl">{categorie.strCategory}</h3>
            <img
              src={categorie.strCategoryThumb}
              alt={categorie.strCategory}
              className="w-[269px] h-[168px]"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
