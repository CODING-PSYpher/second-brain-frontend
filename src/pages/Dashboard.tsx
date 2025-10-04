import { useState } from "react";
import "../App.css";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { CreateContentModel } from "../components/CreateContentModel";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { Sidebar } from "../components/Sidebar";
import { useContent } from "../hooks/useContent";

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const contents = useContent();
  return (

    <div>
      <Sidebar />
      <div className="p-4 ml-72 min-h-screen bg-gray-200">
        <CreateContentModel
          open={modalOpen}
          onClose={() => {
            setModalOpen(false);
          }}
        />
        <div className="flex justify-end gap-4">
          <Button
            variant="secondary"
            text="Share Brain"
            startIcon={ShareIcon()}
          />
          <Button
            onClick={() => {
              setModalOpen(true);
            }}
            variant="primary"
            text="Add Content"
            startIcon={PlusIcon()}
          />
        </div>
        <div className="flex gap-2 flex-wrap ">
          {contents.map(({ _id, type, link, title }) => (
            <Card key={_id} title={title} type={type} link={link} />
          ))}
        </div>
      </div>
    </div>
  );
}
