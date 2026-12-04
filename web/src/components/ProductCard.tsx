import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { money } from '@/lib/money';
import { useCart } from '@/store/cart';
import { toast } from 'sonner';

export function ProductCard({ p }: { p: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ar' ? 'ar' : 'en';
  const add = useCart(s => s.add);
  return (
    <div className="group flex flex-col">
      <Link to={'/product/' + p.slug} className="block relative aspect-[3/4] overflow-hidden bg-muted">
        <img src={p.image} alt={p[`name_${lang}`]} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {p.compare_at && <span dir="ltr" className="absolute top-0 start-0 bg-foreground text-background text-[11px] tracking-widest px-2 py-1">-{Math.round((1 - p.price / p.compare_at) * 100)}%</span>}
        {p.stock <= 0 && <span className="absolute inset-0 bg-background/60 flex items-center justify-center font-semibold">{t('product.out_of_stock')}</span>}
      </Link>
      <div className="pt-3 flex flex-col gap-1">
        <Link to={'/product/' + p.slug} className="font-heading text-base leading-snug hover:underline underline-offset-4 line-clamp-2">{p[`name_${lang}`]}</Link>
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm">
            <span className="font-medium">{money(p.price)}</span>
            {p.compare_at && <span className="text-xs text-muted-foreground line-through ms-2">{money(p.compare_at)}</span>}
          </div>
          <button disabled={p.stock <= 0} aria-label={t('product.add_to_cart')} className="eyebrow border-b border-foreground disabled:opacity-40"
            onClick={() => { add(p); toast.success(t('product.added')); }}>
            {lang === 'ar' ? 'أضف' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
