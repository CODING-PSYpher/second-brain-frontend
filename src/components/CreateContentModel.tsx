import { useRef, useState } from "react";
import { CrossIcon } from "../icons/CrossICon";
import { Button } from "./Button";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";

interface CreateContentModelProps {
  open: boolean;
  onClose: () => void;
}
enum ContentType {
  Youtube = "youtube",
  Twitter = "twitter",
}

export function CreateContentModel({ open, onClose }: CreateContentModelProps) {
  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState(ContentType.Youtube);

  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    axios.post(`${BACKEND_URL}/content`,{
      link,
      title,
      type
    },{
      headers:{
        "Authorization": localStorage.getItem("token")
      }
    })
    window.location.reload(); 
  }

  return (
    <div>
      {open && (
        <div>
          <div className="w-screen h-screen bg-gray-500 fixed top-0 left-0 opacity-60 flex justify-center"></div>
          <div className="w-screen h-screen fixed top-0 left-0  flex justify-center">
            <div className="flex flex-col justify-center opacity-100">
              <div className="rounded p-4 bg-white">
                <div className="flex justify-end">
                  <div onClick={onClose} className="cursor-pointer">
                    <CrossIcon />
                  </div>
                </div>
                <div className="">
                  <Input ref={titleRef} placeholder="title" />
                  <Input ref={linkRef} placeholder="link" />
                </div>
                <div>
                  <h1>Type</h1>
                  <div className="flex gap-1 p-4">
                    <Button
                      text="Youtube"
                      variant={
                        type === ContentType.Youtube ? "primary" : "secondary"
                      }
                      onClick={() => {
                        setType(ContentType.Youtube);
                      }}
                    />
                    <Button
                      text="Twitter"
                      variant={
                        type === ContentType.Twitter ? "primary" : "secondary"
                      }
                      onClick={() => {
                        setType(ContentType.Twitter);
                      }}
                    />
                  </div>
                </div>
                <div className="flex justify-center cursor-pointer">
                  <Button
                    onClick={addContent}
                    variant="primary"
                    text="Submit"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
