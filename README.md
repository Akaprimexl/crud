# CRUD - Qonaq siyahısı

<img width="440" height="960" alt="download" src="https://github.com/user-attachments/assets/644b3f4a-3edc-4ceb-a658-ae89ccb0f246" />


React Native və Expo Router ilə hazırlanmış Dərs 7 tapşırığı. Qonaqları əlavə etmək, siyahıda göstərmək, gəliş statusunu dəyişmək və silmək mümkündür.

## Tapşırıqda olan funksiyalar

- Boş adlar əlavə olunmur.
- Eyni adın təkrar əlavə olunması case-insensitive yoxlanır.
- Qonaq əlavə ediləndə state yeni massivlə yenilənir.
- Qonaq kartına və ya təsdiq düyməsinə toxunaraq `gəldi/gözlənilir` statusu dəyişir.
- Gələn qonağın adı fərqli rəngdə və üstündən xətt çəkilmiş formada görünür.
- Hər qonaq ayrıca silinə bilir.
- Ümumi, gələn və gözlənilən qonaqların sayı göstərilir.
- `Gələnləri sil` yalnız gəlmiş kimi işarələnənləri silir.
- Siyahı boş olanda boş vəziyyət mesajı göstərilir.

## İşə salmaq

Layihə qovluğunda terminal açıb:

```bash
npm install
npx expo start
```

Expo Go ilə QR kodu skan et. Brauzerdə yoxlamaq üçün `w` düyməsini bas və ya `npx expo start --web` işlət.

## State yenilənməsi

Qonaq əlavə etmək `[yeniQonaq, ...indikiSiyahi]` ilə, dəyişdirmək `map()` ilə, silmək `filter()` ilə edilir. Massiv və dəyişən qonaq obyekti yerindəcə mutasiya edilmir. Məlumatlar `useState` daxilində saxlanır; backend və qalıcı yaddaş qoşulmayıb.
