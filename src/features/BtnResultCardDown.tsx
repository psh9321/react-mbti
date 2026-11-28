import { ImageDown } from "lucide-react"

import { toPng } from "html-to-image";

import { useResultCardStore } from "@/entities/result/store/useResultCardStore"
import { useResultHook } from "@/entities/result/hook/useResultHook";

export const BtnResultCardDown = () => {

    const cardRef = useResultCardStore(state => state.cardRef);

    const { type, subTitle } = useResultHook();

    async function OnClickCardDownCallback() {
        
        if(!cardRef) return

        const url = await toPng(cardRef, {
            pixelRatio : 2,
            cacheBust : true,
            style: {
                margin: "0",
                boxShadow: "none"
            }
        });

        const link = document.createElement("a");

        link.download = `${type?.toString()}-${subTitle}.png`;
        link.href = url;
        link.click();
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