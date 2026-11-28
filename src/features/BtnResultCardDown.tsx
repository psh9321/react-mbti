import { ImageDown } from "lucide-react"

import { toPng } from "html-to-image";

import { useResultCardStore } from "@/entities/result/store/useResultCardStore"
import { useResultHook } from "@/entities/result/hook/useResultHook";

export const BtnResultCardDown = () => {

    const cardRef = useResultCardStore(state => state.cardRef);

    const { type, subTitle } = useResultHook();

    async function OnClickCardDownCallback() {
        
        if (!cardRef) return;

        const dataUrl = await toPng(cardRef, {
            pixelRatio: 2,
            cacheBust: false,
            style: {
                margin: "0",
                boxShadow: "none"
            }
        });

        const blob = await fetch(dataUrl).then(res => res.blob());
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.download = `${type?.toString()}-${subTitle}.png`;
        link.href = url;

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }

    return (
        <>
            <button onClick={OnClickCardDownCallback} className="inline-flex items-center gap-[5px] p-[5px_10px] text-[#fff] bg-color-main rounded-[20px]">
                <ImageDown/>
                결과 카드 저장하기
            </button>
        </>
    )
}