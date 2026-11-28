import { useEffect } from "react";

import { Share2 } from "lucide-react";

import { useResultHook } from "@/entities/result/hook/useResultHook";

import { useSocketHook } from "@/app/hooks/useSocketHook";



export const BtnResultShared = () => {

    const { type, subTitle } = useResultHook();

    const { Connect } = useSocketHook();

    function OnClickShareKaKaoCallback() {
        if (!type) return;

        const mbti = type.toString();

        window.Kakao.Share.sendDefault({
            objectType: "feed",
            content: {
                title: `MBTI 테스트 결과 : ${mbti}`,
                description: `${subTitle}`,
                imageUrl : `${window.location.origin}/mbti/${mbti.toLowerCase()}.webp?v=${new Date().toISOString()}`,
                link: {
                    mobileWebUrl: window.location.href,
                    webUrl: window.location.href,
                },
            },
            serverCallbackArgs: {
                shareRequestId: "test",
                mbti,
            },
        });
    }

    useEffect(() => {
        console.log(type, subTitle)        
        // Connect("test")
    },[])

    return (
        <button  onClick={OnClickShareKaKaoCallback} className="flex justify-center items-center w-[280px] h-[45px] leading-[45px] text-[#fff] bg-color-main rounded-[20px]"><Share2 size={20} className="mr-[5px]"/>결과 공유하기</button>
    )
}
