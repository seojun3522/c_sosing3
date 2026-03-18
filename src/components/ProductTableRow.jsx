import React from 'react';
import { ChevronUp, ChevronDown, ZoomIn, ImageIcon, Flag, CheckCircle, Truck, Clock, Edit2, Trash2 } from 'lucide-react';
import { StatusButton } from './StatusButton';
import { InlineComments } from './InlineComments';
import { formatDateTime } from '../utils/formatters';

export const ProductTableRow = React.memo(({ 
    item, idx, isSelected, isEditingNo, editingNoValue, 
    userRole, userKey, sortConfig, imageMapData, comments, settings,
    onSelectItem, onSetEditingNoValue, onSubmitNewNo, onStartEditingNo,
    onMoveOrder, onOpenPreview, onToggleFinalize, onToggleConfirm,
    onToggleSample, onToggleHold, onSetEditingItem, onSetProductForm,
    onSetIsAddModalOpen, onToggleStatus, onToggleDelete, showToast
}) => {
    return (
        <tr className={`hover:bg-gray-50/50 transition-colors ${item.isFinalized ? 'bg-red-50/40' : item.isConfirmed ? 'bg-green-50/30' : item.isHeld ? 'bg-amber-50/30' : ''} ${isSelected ? 'bg-blue-50/30' : ''}`}>
            {userRole === 'admin' && (
                <td className="px-4 py-4 text-center align-middle">
                    <input type="checkbox" checked={isSelected} onChange={() => onSelectItem(item.id)} className="w-4 h-4 accent-indigo-600 cursor-pointer"/>
                </td>
            )}
            <td className="px-2 py-4 text-center font-black align-middle">
                {isEditingNo ? (
                    <input type="number" value={editingNoValue} onChange={(e) => onSetEditingNoValue(e.target.value)} onBlur={() => onSubmitNewNo(item, idx)} onKeyDown={(e) => { if (e.key === 'Enter') onSubmitNewNo(item, idx); else if (e.key === 'Escape') onSetEditingNoValue(null); }} className="w-12 text-center border-2 border-indigo-400 rounded outline-none text-indigo-700 py-1" autoFocus />
                ) : (
                    <div onClick={() => { if (userRole === 'admin') onStartEditingNo(item, idx + 1); else showToast("팀원은 순서를 변경할 수 없습니다.", "error"); }} className={`inline-block px-2 py-1.5 rounded font-mono text-sm transition-all ${userRole === 'admin' && sortConfig.key === 'customOrder' ? 'cursor-pointer text-indigo-600 bg-indigo-50 hover:bg-indigo-100 hover:scale-110 border border-indigo-100 shadow-sm' : 'text-gray-400'}`} title="숫자를 클릭하여 원하는 순서로 즉시 이동">
                        {idx + 1}
                    </div>
                )}
            </td>
            <td className="px-2 py-4 text-center align-middle">
                {userRole === 'admin' && sortConfig.key === 'customOrder' && sortConfig.direction === 'asc' ? (
                    <div className="flex flex-col items-center justify-center gap-1">
                        <button onClick={() => onMoveOrder(idx, 'up')} disabled={idx === 0} className="w-7 h-7 flex items-center justify-center bg-gray-100 rounded-md hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-20 transition-all shadow-sm border"><ChevronUp className="w-4 h-4" /></button>
                        <button onClick={() => onMoveOrder(idx, 'down')} className="w-7 h-7 flex items-center justify-center bg-gray-100 rounded-md hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-20 transition-all shadow-sm border"><ChevronDown className="w-4 h-4" /></button>
                    </div>
                ) : <span className="text-[10px] text-gray-300">-</span>}
            </td>
            
            <td className="px-2 py-4 pl-6 align-middle">
                <div className="flex items-center justify-center gap-2">
                    {imageMapData ? (
                        <React.Fragment>
                            <div className="w-16 h-16 bg-gray-50 rounded-lg flex flex-col items-center justify-center overflow-hidden border cursor-pointer relative group shadow-inner flex-shrink-0" onClick={() => onOpenPreview(item, 0)} title="대표 이미지">
                                {imageMapData.image ? <img src={imageMapData.image} className="absolute inset-0 w-full h-full object-cover" /> : <ImageIcon className="w-6 h-6 text-gray-200"/>}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all z-10"><ZoomIn className="text-white w-5 h-5"/></div>
                            </div>
                            {imageMapData.optionImage && (
                                <div className="w-16 h-16 bg-amber-50 rounded-lg flex items-center justify-center overflow-hidden border border-amber-200 cursor-pointer relative group shadow-inner flex-shrink-0" onClick={() => onOpenPreview(item, 1)} title="옵션 이미지">
                                    <img src={imageMapData.optionImage} className="absolute inset-0 w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all z-10"><ZoomIn className="text-white w-5 h-5"/></div>
                                    <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] text-center font-black py-0.5 z-10">옵션</div>
                                </div>
                            )}
                        </React.Fragment>
                    ) : (
                        <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded-xl flex flex-col items-center justify-center shadow-sm relative flex-shrink-0">
                            <div className="w-4 h-4 border-2 border-gray-200 border-t-indigo-500 rounded-full animate-spin mb-1"></div>
                            <span className="text-[7px] text-gray-400 font-bold">로딩중</span>
                        </div>
                    )}
                </div>
            </td>
            <td className="px-6 py-4 min-w-[200px] align-middle">
                <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[9px] bg-indigo-50 text-indigo-500 px-1.5 py-0.5 rounded border border-indigo-100">{item.project}</span>
                        <span className="text-[9px] text-gray-400">{(item.mainCategory || "미분류")} &gt; {(item.category || "미지정")}</span>
                    </div>
                    <div className="text-gray-900 line-clamp-1 flex items-center gap-2 text-base">
                        <span className="text-[9px] text-gray-400 font-mono border border-gray-200 px-1 rounded bg-gray-50">#{item.itemCode || item.id.slice(-6).toUpperCase()}</span>
                        {item.name}
                    </div>
                    <div className="text-xs text-gray-400 italic line-clamp-1 mt-1">{item.option || '옵션없음'}</div>
                    <div className="flex gap-1.5 mt-2">
                        {(item.links || []).filter(l => l).map((l, i) => <a key={i} href={l} target="_blank" rel="noreferrer" className="bg-orange-50 text-orange-600 text-[9px] px-1.5 py-0.5 rounded border border-orange-100 hover:bg-orange-100 transition-colors">소싱 #{i+1}</a>)}
                        {(item.naverLinks || []).filter(l => l).map((l, i) => <a key={i} href={l} target="_blank" rel="noreferrer" className="bg-green-50 text-green-600 text-[9px] px-1.5 py-0.5 rounded border border-green-100 hover:bg-green-100 transition-colors">경쟁 #{i+1}</a>)}
                    </div>
                </div>
            </td>

            <td className="px-3 py-4 align-middle">
                <div className="grid grid-cols-2 gap-1.5 w-max mx-auto">
                    {userRole === 'admin' ? (
                        <>
                            <button onClick={() => onToggleFinalize(item)} className={`w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg transition-all ${item.isFinalized ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} title="확정"><Flag className="w-3 h-3"/> 확정</button>
                            <button onClick={() => onToggleConfirm(item)} className={`w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg transition-all ${item.isConfirmed ? 'bg-green-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} title="선택"><CheckCircle className="w-3 h-3"/> 선택</button>
                            <button onClick={() => onToggleSample(item)} className={`w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg transition-all ${item.isSampleRequested ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} title="샘플신청"><Truck className="w-3 h-3"/> 샘플</button>
                            <button onClick={() => onToggleHold(item)} className={`w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg transition-all ${item.isHeld ? 'bg-amber-50/30 text-amber-500 border border-amber-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} title="보류"><Clock className="w-3 h-3"/> 보류</button>
                            <button onClick={() => { const imgData = imageMapData || {}; const fullItem = { ...item, image: imgData.image, optionImage: imgData.optionImage }; onSetEditingItem(fullItem); onSetProductForm({ ...fullItem, links: fullItem.links || [''], naverLinks: fullItem.naverLinks || [''] }); onSetIsAddModalOpen(true); }} className="w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="수정"><Edit2 className="w-3 h-3"/> 수정</button>
                            <button onClick={() => onToggleDelete(item)} className="w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="삭제"><Trash2 className="w-3 h-3"/> 삭제</button>
                        </>
                    ) : (
                        <>
                            {item.isFinalized && <span className="w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg bg-red-100 text-red-700 border border-red-200"><Flag className="w-3 h-3"/> 확정</span>}
                            {item.isConfirmed && <span className="w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg bg-green-100 text-green-700 border border-green-200"><CheckCircle className="w-3 h-3"/> 선택</span>}
                            <button onClick={() => onToggleSample(item)} className={`w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg transition-all ${item.isSampleRequested ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`} title="샘플신청"><Truck className="w-3 h-3"/> 샘플</button>
                            
                            {item.isHeld && <span className="w-full px-2 py-1.5 flex items-center justify-center gap-1 text-[11px] rounded-lg bg-amber-100 text-amber-700 border border-amber-200"><Clock className="w-3 h-3"/> 보류</span>}
                            
                            {!item.isConfirmed && !item.isFinalized && !item.isHeld && !item.isSampleRequested && <span className="w-full text-[11px] text-gray-400 px-2 py-1.5 flex items-center justify-center col-span-2">진행중</span>}
                        </>
                    )}
                </div>
            </td>

            <td className="px-4 py-4 w-72 min-w-[280px] align-middle bg-gray-50/30 border-r border-gray-100">
                <InlineComments 
                    productId={item.id}
                    comments={comments}
                    userKey={userKey}
                    userRole={userRole}
                    teamMembers={settings.teamMembers}
                />
            </td>

            <td className="px-4 py-4 text-center align-middle">
                {(() => {
                    const dt = formatDateTime(item.createdAt);
                    return <div className="flex flex-col items-center justify-center gap-1"><span className="text-[15px] text-gray-800 tracking-wider">{dt.date}</span><span className="text-xs text-gray-500 font-mono">{dt.time}</span></div>;
                })()}
            </td>
            <td className="px-4 py-4 text-center align-middle">
                {(() => {
                    const dt = formatDateTime(item.updatedAt || item.createdAt);
                    return <div className="flex flex-col items-center justify-center gap-1"><span className="text-[15px] text-gray-800 tracking-wider">{dt.date}</span><span className="text-xs text-gray-500 font-mono">{dt.time}</span></div>;
                })()}
            </td>
            <td className="px-4 py-4 text-right align-middle">
                <div className="text-orange-600 font-mono text-base">{item.cny || 0} ¥</div>
            </td>
            <td className="px-4 py-4 text-right align-middle">
                <div className="text-gray-600 font-mono text-base">{item.cost?.toLocaleString()}원</div>
            </td>
            <td className="px-4 py-4 text-right align-middle">
                <div className="text-indigo-600 font-mono text-lg">{item.price?.toLocaleString()}원</div>
            </td>
            <td className="px-4 py-4 text-right align-middle pr-6">
                <div className="font-mono text-gray-800 text-base">{(item.price - item.cost)?.toLocaleString()}원</div>
                <div className="text-[11px] text-gray-400 font-mono mt-1">({item.price ? (((item.price - item.cost) / item.price) * 100).toFixed(1) : 0}%)</div>
            </td>

            {(settings.teamMembers || []).map((m, i) => (
                <td key={m.key} className={`px-3 py-4 text-center align-middle bg-gray-50/50 ${i === 0 ? 'border-l border-gray-100' : ''}`}>
                    <StatusButton status={item.approvals?.[m.key] || 'pending'} onClick={() => { if (userRole === 'admin' || userKey === m.key) onToggleStatus(item, m.key); else showToast("본인 이름의 항목만 체크할 수 있습니다.", "error"); }} />
                </td>
            ))}
        </tr>
    );
}, (prev, next) => {
    return (
        prev.item === next.item &&
        prev.isSelected === next.isSelected &&
        prev.isEditingNo === next.isEditingNo &&
        prev.editingNoValue === next.editingNoValue &&
        prev.idx === next.idx &&
        prev.sortConfig.key === next.sortConfig.key &&
        prev.sortConfig.direction === next.sortConfig.direction &&
        prev.imageMapData === next.imageMapData &&
        prev.comments === next.comments &&
        prev.settings === next.settings
    );
});
