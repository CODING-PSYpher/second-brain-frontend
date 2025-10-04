import { ShareIcon } from "../icons/ShareIcon";

interface CardProp{
    title:string;
    link:string;
    type:"twitter"|"youtube";
}

export function Card({link, title, type}: CardProp) {
  return (
    <div>
      <div className="bg-white rounded-md shadow-md border-slate-100 border max-w-72 p-8">
        <div className="flex justify-between">
          <div className="flex items-center ">
            <div className="pr-2 text-gray-500 ">
              <ShareIcon />
            </div>
            {title}
          </div>
          <div className="flex text-gray-500 items-center">
            <div className="pr-2">
                <a href={link} target="_blank" >
              <ShareIcon />
              </a>
            </div>
            <div className="">
              <ShareIcon />
            </div>
          </div>
        </div>
        <div className="pt-4">
          {type ==="youtube" && <iframe
            className="w-full"
            src={link.replace("watch", "embed").replace("?v=", "/")}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>}

          {type==="twitter" &&  <blockquote className="twitter-tweet">
            <a href={link.replace("x.com", "twitter.com")}></a>
          </blockquote>}
         
        </div>
      </div>
    </div>
  );
}
