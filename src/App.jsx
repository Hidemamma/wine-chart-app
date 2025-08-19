
import React, { useMemo, useState, useEffect } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from "recharts";

const tsvData = `項目	タイプ	国	地域／詳細	メモ
Chardonnay	白	フランス	ブルゴーニュ（シャブリ／コート・ド・ボーヌ）	産地で樽香や酸のニュアンスが変化
Sauvignon Blanc	白	フランス	ロワール（サンセール／プイィ・フュメ）	ハーブ香、柑橘、ミネラル感
Riesling	白	ドイツ	モーゼル	高い酸、石油香、ライム
Pinot Grigio	白	イタリア	フリウリ＝ヴェネツィア・ジュリア	軽快でフレッシュ
Viognier	白	フランス	コンドリュー（ローヌ）	アプリコット、白い花
Pinot Noir	赤	フランス	ブルゴーニュ（コート・ド・ール）	赤果実、繊細な酸とタンニン
Cabernet Sauvignon	赤	フランス	ボルドー（メドック）	カシス、杉、タンニンしっかり
Merlot	赤	フランス	ボルドー（右岸）	プラム、柔らかな口当たり
Syrah	赤	フランス	ローヌ（北部）	黒胡椒、スミレ、濃厚な果実味
Nebbiolo	赤	イタリア	ピエモンテ（バローロ／バルバレスコ）	バラ、タール、強いタンニン
スパークリング	香り			青リンゴ、洋梨、白い花、ブリオッシュ、焼きたてパン、アーモンド
スパークリング	味			シャープな酸、きめ細かい泡、ミネラル感、柑橘の爽快感
スパークリング	色			淡いレモンイエロー、細かい泡の連なり（ペルラージュ）
白ワイン	香り			レモン、グレープフルーツ、青リンゴ、アカシア、ミネラル、蜂蜜（熟成）
白ワイン	味			フレッシュな酸、柑橘の苦み、ミネラル感、まろやかな口当たり（樽熟成）
白ワイン	色			淡い緑がかったレモンイエロー（若い）〜黄金色（熟成）
オレンジワイン	香り			アプリコット、オレンジピール、ハーブ、紅茶、ドライフラワー、蜂蜜
オレンジワイン	味			柔らかな酸、紅茶のような渋み、果皮由来の旨味
オレンジワイン	色			アンバーオレンジ〜銅色
ロゼワイン	香り			イチゴ、ラズベリー、スイカ、バラ、ハーブ
ロゼワイン	味			軽やかな酸、フルーティでドライ、時に塩味
ロゼワイン	色			淡いサーモンピンク〜チェリーピンク
赤ワイン	香り			チェリー、カシス、スミレ、黒胡椒、タバコ、革
赤ワイン	味			果実味と酸味のバランス、渋み（タンニン）、ボディ感
赤ワイン	色			ルビー（若い）〜ガーネット（熟成）〜レンガ色（古酒）
ナチュラルワイン	香り			レモンピール、グレープフルーツ、柚子、金柑、アプリコット、白桃、梅、ラズベリー、カシス、干しアプリコット、ドライフィグ
ナチュラルワイン	香り			アカシア、カモミール、スミレ、バラ、ジャスミン、ローズマリー、タイム、ミント、紅茶葉、ほうじ茶、枯葉
ナチュラルワイン	香り			黒胡椒、クローブ、シナモン、カルダモン、ヨーグルト、酵母、パン生地、味噌、バター、クリーム、サワークリーム
ナチュラルワイン	香り			アーモンド、ヘーゼルナッツ、キャラメル、メープル、シェリー香、蜂蜜、干し草
ナチュラルワイン	香り			湿った土、森の下草、チョーク、石灰、火打石、鉱物水、マッシュルーム、ポルチーニ
ナチュラルワイン	香り			マッチ、ゴム、火薬、酢、バルサミコ、梅酢、馬小屋、革、羊毛、煮リンゴ、煮イチジク
ナチュラルワイン	味			フレッシュな酸と柔らかな果実味、紅茶のようなタンニン、柑橘の皮の渋み
ナチュラルワイン	味			果実と酸のバランス、旨味の広がり、軽い発泡感、わずかな塩味
ナチュラルワイン	味			還元香が開いていく過程の変化、複雑な発酵ニュアンス
ナチュラルワイン	色			淡いにごりを伴うレモンイエロー〜アンバー、軽くオレンジがかったトーン
ナチュラルワイン	色			濁りのあるサーモンピンク〜チェリーピンク（ロゼタイプ）
ナチュラルワイン	色			ルビーに曇りのある赤、ややブラウンを帯びることも`;

const METRICS = [
  { key: "BO", label: "BO（ボディ）" },
  { key: "FR", label: "FR（フルーツ）" },
  { key: "UM", label: "UM（旨味）" },
  { key: "AC", label: "AC（酸）" },
  { key: "MI", label: "MI（ミネラル）" },
  { key: "TA", label: "TA（タンニン）" },
  { key: "OA", label: "OA（樽感）" },
  { key: "SW", label: "SW（糖）" },
];

const emptyEntry = {
  name: "", price: "", grapes: "", memo: "", photo: null, tastingNote: "",
  BO: 3, FR: 3, UM: 3, AC: 3, MI: 3, TA: 3, OA: 3, SW: 3,
};

export default function App() {
  const [entry, setEntry] = useState(emptyEntry);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [scale, setScale] = useState(5);
  const [learningData, setLearningData] = useState({ grapes: [], memo: {} });
  const [focusedField, setFocusedField] = useState(null);
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  useEffect(() => {
    const lines = tsvData.trim().split('\n').slice(1);
    const grapeSuggestions = [];
    const memoSuggestions = {};
    lines.forEach(line => {
      const [item, type, , , memo] = line.split('\t');
      if (type === '白' || type === '赤') {
        grapeSuggestions.push(item);
      } else {
        const key = `${item}_${type}`;
        if (!memoSuggestions[key]) memoSuggestions[key] = [];
        memoSuggestions[key].push(...memo.split(/[、／〜]/).map(s => s.trim()).filter(s => s));
      }
    });
    setLearningData({ grapes: [...new Set(grapeSuggestions)], memo: memoSuggestions });
  }, []);

  const [rows, setRows] = useState(() => {
    try {
      const savedRows = localStorage.getItem('wine-app-rows');
      if (savedRows) {
        const parsedRows = JSON.parse(savedRows);
        return parsedRows.map(row => ({ ...emptyEntry, ...row }));
      }
      return [];
    } catch (error) {
      console.error("Failed to parse rows from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('wine-app-rows', JSON.stringify(rows));
  }, [rows]);

  const sum = useMemo(() => METRICS.reduce((acc, m) => acc + Number(entry[m.key] || 0), 0), [entry]);
  const avg = useMemo(() => (METRICS.length ? sum / METRICS.length : 0), [sum]);

  const handleChange = (key, value) => {
    let processedValue = value;
    if (key === 'price') {
      const halfWidthValue = value.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (s) => {
        return String.fromCharCode(s.charCodeAt(0) - 0xFEE0);
      });
      processedValue = halfWidthValue.replace(/[^0-9]/g, '');
    }
    setEntry((prev) => ({ ...prev, [key]: processedValue }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsProcessingPhoto(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const MAX_WIDTH = 200;
        const MAX_HEIGHT = 200;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; }
        } else {
          if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setEntry((prev) => ({ ...prev, photo: dataUrl }));
        setIsProcessingPhoto(false);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSuggestionClick = (field, text) => {
    const currentText = entry[field] || '';
    const newText = currentText ? `${currentText}、${text}` : text;
    handleChange(field, newText);
  };

  const [tastingNote, setTastingNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateTastingNote = async (row) => {
    setIsLoading(true);
    setError(null);
    setTastingNote(''); // Clear previous note

    const wineData = `ワイン名: ${row.name}\nぶどう品種: ${row.grapes}\n価格: ${row.price}円\n評価:\n${METRICS.map(m => `- ${m.label}: ${row[m.key]}`).join('\n')}\nメモ: ${row.memo}`;

    try {
      const response = await fetch('/.netlify/functions/generate_note', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ wine_data: wineData }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'テイスティングノートの生成に失敗しました。');
      }

      const data = await response.json();
      setTastingNote(data.tasting_note);
      // Optionally, update the row with the new tasting note
      setRows(prevRows => prevRows.map(r => r.createdAt === row.createdAt ? { ...r, tastingNote: data.tasting_note } : r));

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addRow = () => {
    if (!entry.name.trim()) { alert("ワイン名を入力してください"); return; }
    const newRow = { ...entry, sum: sum, avg: avg.toFixed(2), createdAt: new Date().toISOString() };
    setRows((prev) => [newRow, ...prev]);
    setEntry(emptyEntry);
    setSelectedIndex(0);
  };

  const updateRow = () => {
    if (selectedIndex === null) return;
    if (!entry.name.trim()) { alert("ワイン名を入力してください"); return; }
    const updatedRow = { ...entry, sum: sum, avg: avg.toFixed(2), createdAt: rows[selectedIndex].createdAt };
    const newRows = rows.map((row, index) => (index === selectedIndex ? updatedRow : row));
    setRows(newRows);
    setEntry(emptyEntry);
    setSelectedIndex(null);
  };

  const deleteRow = (idx) => {
    setRows((prev) => prev.filter((_, i) => i !== idx));
    if (selectedIndex === idx) setSelectedIndex(null);
  };

  const exportCSV = () => {
    const header = ["ワイン名", "ぶどう品種", ...METRICS.map((m) => m.label), "合計点", "平均点", "金額", "メモ", "作成日時"];
    const lines = rows.map((r) => [r.name, r.grapes, ...METRICS.map((m) => r[m.key]), r.sum, r.avg, r.price, r.memo, r.createdAt]);
    const csv = [header, ...lines].map((cols) => cols.map((c) => {
      const s = String(c ?? "");
      if (s.match(/[",\n]/)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    }).join(",")).join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wine_scores.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const radarData = useMemo(() => {
    if (selectedIndex == null || !rows[selectedIndex]) return [];
    return METRICS.map((m) => ({ subject: m.key, 値: Number(rows[selectedIndex][m.key]) }));
  }, [rows, selectedIndex]);

  const options = useMemo(() => {
    const arr = [];
    for (let i = 1; i <= scale; i++) arr.push(i);
    return arr;
  }, [scale]);

  return (
    <div className="min-h-screen bg-background text-main-text font-sans p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex items-center justify-between py-4">
          <h1 className="text-3xl font-serif text-gold">Wine Journal</h1>
          <div className="flex items-center gap-2">
            <label className="text-sm text-muted-text">評価スケール</label>
            <select className="bg-card border border-white/20 rounded-md px-2 py-1 text-sm focus:ring-gold focus:border-gold transition-all duration-200" value={scale} onChange={(e) => setScale(Number(e.target.value))}>
              <option value={5}>1〜5</option>
              <option value={10}>1〜10</option>
            </select>
            <button onClick={exportCSV} className="ml-3 px-3 py-2 rounded-lg shadow bg-card border border-white/20 hover:border-gold text-sm text-muted-text hover:text-main-text transition-colors duration-200">CSV書き出し</button>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-card rounded-xl shadow-lg border border-white/10 p-5">
            <h2 className="font-serif text-2xl text-gold mb-4">評価入力</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2"><label className="block text-sm mb-1 text-muted-text">ワイン名</label><input type="text" className="w-full bg-background border border-white/20 rounded-md px-3 py-3 text-2xl focus:ring-gold focus:border-gold transition-all duration-200" placeholder="例）Rosso di Montepulciano 2006" value={entry.name} onChange={(e) => handleChange("name", e.target.value)} /></div>
              <div className="col-span-1 md:col-span-2"><label className="block text-sm mb-1 text-muted-text">写真</label><input type="file" accept="image/*" className="w-full text-sm text-muted-text file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-background file:text-gold hover:file:bg-white/10 transition-colors duration-200" onChange={handlePhotoChange} />{entry.photo && <div className="mt-2"><img src={entry.photo} alt="Preview" className="h-24 w-24 object-cover rounded-lg border-2 border-white/20" /></div>}</div>
              <div className="col-span-1 md:col-span-2"><label className="block text-sm mb-1 text-muted-text">ぶどう品種</label><input type="text" className="w-full bg-background border border-white/20 rounded-md px-3 py-2 focus:ring-gold focus:border-gold transition-all duration-200" placeholder="例）サンジョヴェーゼ" value={entry.grapes} onChange={(e) => handleChange("grapes", e.target.value)} onFocus={() => setFocusedField('grapes')} onBlur={() => setTimeout(() => setFocusedField(null), 150)} />{focusedField === 'grapes' && (<div className="mt-2 flex flex-wrap gap-1">{learningData.grapes.filter(g => g.toLowerCase().includes(entry.grapes.toLowerCase())).slice(0, 10).map(g => (<button key={g} onClick={() => handleChange('grapes', g)} className="px-2 py-1 text-xs bg-background border border-white/20 rounded-full hover:border-gold hover:text-gold text-muted-text transition-colors duration-200">{g}</button>))}</div>)}</div>
              {METRICS.map((m) => (<div key={m.key}><label className="block text-sm mb-1 text-muted-text">{m.label}</label><select className="w-full bg-background border border-white/20 rounded-md px-3 py-2 focus:ring-gold focus:border-gold transition-all duration-200" value={entry[m.key]} onChange={(e) => handleChange(m.key, Number(e.target.value))}>{options.map((n) => (<option key={n} value={n}>{n}</option>))}</select></div>))}
              <div className="col-span-1 md:col-span-2"><label className="block text-sm mb-1 text-muted-text">上代金額</label><input type="text" inputMode="numeric" pattern="[0-9]*" className="w-full bg-background border border-white/20 rounded-md px-3 py-2 focus:ring-gold focus:border-gold transition-all duration-200" placeholder="例）3500" value={entry.price} onChange={(e) => handleChange("price", e.target.value)} /></div>
              <div className="col-span-1 md:col-span-2"><label className="block text-sm mb-1 text-muted-text">メモ（特徴など）</label><textarea className="w-full bg-background border border-white/20 rounded-md px-3 py-2" rows={4} placeholder="例）長期熟成による複雑な香り。タンニンはしっかりしているが、口当たりはまろやか。" value={entry.memo} onChange={(e) => handleChange("memo", e.target.value)} onFocus={() => setFocusedField('memo')} onBlur={() => setTimeout(() => setFocusedField(null), 150)}></textarea>{focusedField === 'memo' && (<div className="p-2 border border-white/10 rounded-md mt-1 bg-background/50"><div className="max-h-32 overflow-y-auto">{Object.entries(learningData.memo).map(([category, keywords]) => (<div key={category} className="mb-2"><h4 className="font-semibold text-xs text-gold mb-1">{category.replace('_', ' ')}</h4><div className="flex flex-wrap gap-1">{keywords.map(kw => (<button key={kw} onClick={() => handleSuggestionClick('memo', kw)} className="px-2 py-1 text-xs bg-background border border-white/20 rounded-full hover:border-gold hover:text-gold text-muted-text transition-colors duration-200">{kw}</button>))}</div></div>))}</div></div>)}</div>
            </div>
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-muted-text">合計点: <span className="font-bold text-main-text text-base">{sum}</span> ／ 平均点: <span className="font-bold text-main-text text-base">{avg.toFixed(2)}</span></div>
              <div className="flex items-center gap-3">
                <button onClick={() => { setEntry(emptyEntry); setSelectedIndex(null); }} className="px-4 py-2 rounded-lg border border-white/20 bg-card hover:border-gold text-sm text-muted-text hover:text-main-text transition-colors duration-200">フォームをクリア</button>
                {selectedIndex === null ? (<button onClick={addRow} disabled={isProcessingPhoto} className="px-6 py-3 rounded-lg bg-bordeaux text-white shadow-lg hover:bg-opacity-80 text-lg font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">{isProcessingPhoto ? '画像を処理中...' : '記録する'}</button>) : (<button onClick={updateRow} disabled={isProcessingPhoto} className="px-6 py-3 rounded-lg bg-gold text-background shadow-lg hover:bg-opacity-80 text-lg font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">{isProcessingPhoto ? '画像を処理中...' : '更新する'}</button>)}
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl shadow-lg border border-white/10 p-5">
            <h2 className="font-serif text-2xl text-gold mb-4">レーダーチャート</h2>
            <div className="h-64 flex items-center justify-center">
              <RadarChart data={radarData} outerRadius={90} width={320} height={250}><PolarGrid gridType="circle" stroke="#fff" strokeOpacity={0.2} /><PolarAngleAxis dataKey="subject" stroke="#E8E6ED" /><PolarRadiusAxis angle={30} domain={[0, scale]} stroke="#E8E6ED" strokeOpacity={0.5} /><Radar name="評価" dataKey="値" stroke="#D9B059" fill="#D9B059" fillOpacity={0.6} /><Legend wrapperStyle={{color: '#E8E6ED'}} /></RadarChart>
            </div>
            <p className="text-xs text-muted-text mt-2 text-center">表の行をクリックするとチャートが更新されます。</p>
          </div>
        </div>

        {/* 記録一覧 */}
        <div className="bg-card rounded-xl shadow-lg border border-white/10 p-5">
          <h2 className="font-serif text-2xl text-gold mb-4">記録一覧</h2>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {entry.name.trim() && (
              <div className="bg-white/5 p-3 rounded-lg border border-yellow-400/50 pointer-events-none">
                <div className="flex gap-3">
                  <div className="flex-grow"><h3 className="font-bold text-lg text-main-text">{entry.name}</h3><p className="text-sm text-muted-text">{entry.grapes}</p></div>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2 text-center">{METRICS.map(m => <div key={m.key}><div className="text-xs text-muted-text">{m.key}</div><div className="font-bold text-lg">{entry[m.key]}</div></div>)}</div>
                <p className="text-center text-yellow-400/80 text-sm italic mt-2">入力中...</p>
              </div>
            )}
            {rows.map((r, idx) => (
              <div key={idx} onClick={() => { setSelectedIndex(idx); setEntry(r); }} className={`p-3 rounded-lg transition-all duration-200 ${selectedIndex === idx ? 'bg-gold/20 ring-2 ring-gold' : 'bg-white/5'}`}>
                <div className="flex gap-3">
                  <div className="flex-grow"><h3 className="font-bold text-lg text-main-text">{r.name}</h3><p className="text-sm text-muted-text">{r.grapes}</p><p className="text-sm text-muted-text">{r.price ? `${r.price}円` : ''}</p></div>
                  <div className="flex-shrink-0 space-y-2 flex flex-col items-center">
                    <button onClick={(e) => { e.stopPropagation(); generateTastingNote(r); }} className="px-2 py-1 rounded-lg border border-white/20 text-xs text-muted-text hover:border-gold hover:text-gold transition-colors duration-200" disabled={isLoading}>
                      {isLoading && selectedIndex === idx ? '生成中...' : 'テイスティングノートを生成'}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); deleteRow(idx); }} className="px-2 py-1 rounded-lg border border-white/20 text-xs text-muted-text hover:border-red-500/50 hover:text-red-500 transition-colors duration-200">削除</button>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2 text-center">{METRICS.map(m => <div key={m.key}><div className="text-xs text-muted-text">{m.key}</div><div className="font-bold text-lg">{r[m.key]}</div></div>)}</div>
                {r.tastingNote && (
                  <div className="mt-3 p-2 bg-white/10 rounded-md text-sm text-main-text whitespace-pre-wrap">
                    {r.tastingNote}
                  </div>
                )}
                {isLoading && selectedIndex === idx && <p className="text-center text-sm text-gold mt-2">生成中...</p>}
                {error && selectedIndex === idx && <p className="text-center text-sm text-red-500 mt-2">エラー: {error}</p>}
              </div>
            ))}
            {rows.length === 0 && !entry.name.trim() && (<p className="py-4 text-center text-muted-text">まだ記録がありません。</p>)}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-white/10"><th className="py-2 pr-4 text-left font-semibold">ワイン名</th><th className="py-2 pr-4 text-left font-semibold">ぶどう品種</th>{METRICS.map((m) => (<th key={m.key} className="py-2 pr-4 text-left font-semibold">{m.key}</th>))}<th className="py-2 pr-4 text-left font-semibold">合計</th><th className="py-2 pr-4 text-left font-semibold">平均</th><th className="py-2 pr-4 text-left font-semibold">金額</th><th className="py-2 pr-4 text-left font-semibold">操作</th></tr>
              </thead>
              <tbody>
                {entry.name.trim() && (<tr className="bg-white/5 pointer-events-none"><td className="py-2 pr-4 font-bold text-lg">{entry.name}</td><td className="py-2 pr-4 text-muted-text">{entry.grapes}</td>{METRICS.map((m) => (<td key={m.key} className="py-2 pr-4 font-bold text-lg">{entry[m.key]}</td>))}<td className="py-2 pr-4 text-muted-text">{sum}</td><td className="py-2 pr-4 text-muted-text">{avg.toFixed(2)}</td><td className="py-2 pr-4 text-muted-text">{entry.price}</td><td className="py-2 pr-4 text-muted-text italic">入力中...</td></tr>)}
                {rows.length === 0 && !entry.name.trim() && (<tr><td className="py-4 text-center text-muted-text" colSpan={METRICS.length + 6}>まだ記録がありません。上のフォームから追加してください。</td></tr>)}
                {rows.map((r, idx) => (<tr key={idx} className={`border-b border-white/10 hover:bg-white/5 cursor-pointer ${selectedIndex === idx ? "bg-white/10" : ""}`} onClick={() => { setSelectedIndex(idx); setEntry(r); }}><td className="py-2 pr-4 font-bold text-lg">{r.name}</td><td className="py-2 pr-4 text-muted-text">{r.grapes}</td>                  {METRICS.map((m) => (<td key={m.key} className="py-2 pr-4 font-bold text-lg">{r[m.key]}</td>))}<td className="py-2 pr-4 text-muted-text">{r.sum}</td><td className="py-2 pr-4 text-muted-text">{r.avg}</td><td className="py-2 pr-4 text-muted-text">{r.price}</td><td className="py-2 pr-4"><div className="flex flex-col gap-y-2"><button onClick={(e) => { e.stopPropagation(); generateTastingNote(r); }} className="px-2 py-1 rounded-lg border border-white/20 text-xs text-muted-text hover:border-gold hover:text-gold transition-colors duration-200" disabled={isLoading}>
  {isLoading && selectedIndex === idx ? '生成中...' : 'テイスティングノートを生成'}
</button><button onClick={(e) => { e.stopPropagation(); deleteRow(idx); }} className="px-2 py-1 rounded-lg border border-white/20 text-muted-text hover:border-red-500/50 hover:text-red-500 transition-colors duration-200">削除</button></div>
{r.tastingNote && (
  <div className="mt-3 p-2 bg-white/10 rounded-md text-sm text-main-text whitespace-pre-wrap">
    {r.tastingNote}
  </div>
)}
{isLoading && selectedIndex === idx && <p className="text-center text-sm text-gold mt-2">生成中...</p>}
{error && selectedIndex === idx && <p className="text-center text-sm text-red-500 mt-2">エラー: {error}</p>}</td></tr>))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="text-xs text-muted-text text-center py-4 space-y-2">
          <p>Tasting Method by TM Kyoji YAMADA</p>
          <p>Wine Journal v2.9 – Final</p>
        </footer>
      </div>
    </div>
  );
}
