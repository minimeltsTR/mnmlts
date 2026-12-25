$p = 'C:\minimelts\src\components\sections/AuthorityStrip.tsx'
$c = Get-Content $p -Raw
$c = $c.Replace('imagePath("/images/kurum/dunya.jpg")', 'imagePath("/images/kurum/Dunya_studio.jpg")')
$c = $c.Replace('imagePath("/images/kurum/25.jpg")', 'imagePath("/images/kurum/Kum_studio.jpg")')
$c = $c.Replace('imagePath("/images/kurum/1000.jpg")', 'imagePath("/images/kurum/Konum_studio.jpg")')
$c = $c.Replace('imagePath("/images/kurum/patent.jpg")', 'imagePath("/images/kurum/Mikroskop_studio.jpg")')
$c = $c.Replace('alt: "50 ülkede global erişim"', 'alt: "Dünya çapında erişim"')
$c = $c.Replace('alt: "25 yılı aşkın marka deneyimi"', 'alt: "25 yıl deneyim"')
$c = $c.Replace('alt: "Binlerce etkin tedarik noktası"', 'alt: "Satış noktası ağı"')
$c = $c.Replace('alt: "Patentli kriyojenik teknoloji"', 'alt: "Patentli teknoloji"')
Set-Content -Path $p -Value $c -Encoding UTF8
Write-Output "kaydedildi"