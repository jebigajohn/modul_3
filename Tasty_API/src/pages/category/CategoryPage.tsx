import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { Meal } from '../../interface/Interfaces'
import { filterByCategories } from '../../api/Filter'

export default function CategoryPage() {
  const { name } = useParams<{ name: string }>()
  const [meals, setMeals] = useState<Meal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!name) return
    setLoading(true)
    filterByCategories(name)
      .then(setMeals)
      .catch(() => setError('Fetch Error'))
      .finally(() => setLoading(false))
  }, [name])

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>
  if (!Array.isArray(meals) || meals.length === 0) return <p>No meals found</p>

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-5xl text-[var(--mint)] font-light text-nowrap">
        Everything {name}
      </h2>

      <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-5">
        {meals.map((meal) => (
          <Link
            key={meal.idMeal}
            to={`/category/${name!}/${meal.idMeal}`}
            className="
    rounded-2xl p-8 flex flex-col w-xs gap-5 items-center
    even:bg-[var(--mint)] odd:bg-[var(--sage)] 
  "
          >
            <h3
              className="
      text-white text-2xl text-center font-light
      line-clamp-2 
      h-[64px] flex items-center justify-center
    "
            >
              {meal.strMeal}
            </h3>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-[269px] h-[168px] rounded-2xl object-cover"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
