import { AUTHOR_NAME, SITE_NAME } from '@/consts/site.consts';

type SocialCardProps = { title: string; previewDataUrl?: string; previewSize?: { width: number; height: number } };

export const SocialCard = ({ title, previewDataUrl, previewSize = { width: 550, height: 470 } }: SocialCardProps) => {
    const scale = Math.min(550 / previewSize.width, 470 / previewSize.height);

    return (
    <div tw='relative w-full h-full flex bg-[#071b36] text-[#fff5e0] p-[64px] items-center'>
        <div tw='absolute inset-0 flex'>
            <svg width='1200' height='630' viewBox='0 0 1200 630' xmlns='http://www.w3.org/2000/svg'>
                <defs>
                    <linearGradient id='card-background' x1='0' y1='0' x2='1' y2='1'>
                        <stop offset='0%' stopColor='#071b36' />
                        <stop offset='100%' stopColor='#124c64' />
                    </linearGradient>
                </defs>
                <rect width='1200' height='630' fill='url(#card-background)' />
            </svg>
        </div>
        <div tw={`flex flex-col ${previewDataUrl ? 'w-[470px] mr-[48px]' : 'w-[1000px]'}`}>
            <div tw='flex text-[26px] text-[#ffc47b] mb-[28px]'>{SITE_NAME}</div>
            <div tw={`flex font-bold leading-[1.1] mb-[28px] ${previewDataUrl ? 'text-[64px]' : 'text-[80px]'}`}>{title}</div>
            <div tw='flex text-[28px] text-[#c1dbe5]'>HTML & CSS · {AUTHOR_NAME}</div>
        </div>
        {previewDataUrl && (
            <div tw='w-[550px] h-[470px] flex items-center justify-center'>
                {/* ImageResponse embeds local bytes; browser image optimization does not apply. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewDataUrl} alt={title} width={Math.round(previewSize.width * scale)} height={Math.round(previewSize.height * scale)} />
            </div>
        )}
    </div>
    );
};
