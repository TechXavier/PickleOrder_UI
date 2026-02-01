import { Link } from 'react-router-dom';
import { Category } from '@/types/database';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link 
      to={`/products?category=${category.id}`}
      className="group block"
    >
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
        <img
          src={category.image_url || '/placeholder.svg'}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
          <h3 className="font-serif text-xl md:text-2xl font-bold text-background mb-1 group-hover:text-accent transition-colors">
            {category.name}
          </h3>
          <p className="text-background/80 text-sm line-clamp-2">
            {category.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
