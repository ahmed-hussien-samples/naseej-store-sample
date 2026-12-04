import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { api } from '@/lib/api';
import { ProductCard } from '@/components/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

const img = (n: string) => `${import.meta.env.BASE_URL}images/editorial/${n}.jpg`;

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ar' ? 'ar' : 'en';
  const [featured, setFeatured] = useState<any[]>([]);
  const [cats, setCats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([api.products({ featured: '1', limit: '8' }), api.categories()])
      .then(([p, c]) => { setFeatured(p); setCats(c); })
      .finally(() => setLoading(false));
  }, []);
  return (
    <div>
      <section className="border-b">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-0">
          <div className="md:col-span-5 px-6 py-14 md:py-24 flex flex-col justify-center gap-6 md:border-e">
            <span className="eyebrow text-muted-foreground">{lang === 'ar' ? 'الإصدار الحالي' : 'Current edit'} · No. 01</span>
            <h1 className="text-5xl sm:text-6xl leading-[1.05]">{t('hero.title')}</h1>
            <p className="text-muted-foreground max-w-sm">{t('hero.sub')}</p>
            <div className="flex gap-6 items-center pt-2">
              <Link to="/shop" className="eyebrow border-b-2 border-foreground pb-1 font-semibold">{t('hero.cta')}</Link>
              <Link to="/shop?category=outerwear" className="eyebrow text-muted-foreground pb-1">{t('hero.secondary')}</Link>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-3 gap-0 h-[420px] md:h-[620px]">
            <img src={img('jacket')} alt="" className="col-span-2 row-span-2 w-full h-full object-cover" />
            <img src={img('shirt')} alt="" className="w-full h-full object-cover border-s" />
            <img src={img('tote')} alt="" className="w-full h-full object-cover border-s border-t" />
          </div>
        </div>
      </section>
      <section className="border-b bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-x-10 gap-y-2 justify-center eyebrow text-secondary-foreground">
          {cats.map(c => <Link key={c.slug} to={'/shop?category=' + c.slug} className="hover:underline underline-offset-4">{c[`name_${lang}`]} <span className="opacity-60">({c.count})</span></Link>)}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8 border-b pb-3">
          <h2 className="text-3xl">{t('home.featured')}</h2>
          <Link to="/shop" className="eyebrow">{t('home.view_all')} →</Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4]" />)}</div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">{featured.map(p => <ProductCard key={p.id} p={p} />)}</div>
        )}
      </section>
      <section className="border-t">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2">
          <img src={img('trou')} alt="" className="w-full h-80 md:h-[460px] object-cover object-top" />
          <div className="px-6 py-14 md:px-16 flex flex-col justify-center gap-4 bg-secondary">
            <span className="eyebrow text-muted-foreground">{lang === 'ar' ? 'عن نسيج' : 'The idea'}</span>
            <h2 className="text-3xl">{lang === 'ar' ? 'أقل قطع، أطول عمر.' : 'Fewer pieces, worn for years.'}</h2>
            <p className="text-muted-foreground">{t('home.why1d')}</p>
            <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'متجر تجريبي بمنتجات وهمية.' : 'Sample store. Fictional products.'}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
