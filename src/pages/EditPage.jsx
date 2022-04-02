import { useState, useRef, useEffect } from "react";
import { Heading } from "../components";
import { tools } from "../components/Tools";
import Tools from "../components/Tools/Tools";
import { BiSave, BiReset } from "react-icons/bi";
import { useAppContext } from "../context/AppContext";
import { imagePreview } from "../utils/imagePreview";

import "./EditPage.scss";

const EditPage = () => {
  const { edit } = useAppContext();
  const { tool, file, setCropFile, preview, setPreview } = useAppContext();
  const [rotation, setRotation] = useState();
  const imgRef = useRef(null);
  const [crop, setCrop] = useState();
  const [completeCrop, setCompleteCrop] = useState({});

  useEffect(() => {
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  }, [file]);
  const ToolEl = tools[tool]?.component;
  if (!edit) {
    return null;
  }

  const handleChange = (id, value) => {
    console.log({ id, value });
  };

  const handleSave = () => {
    if (completeCrop?.width && completeCrop?.height && imgRef.current) {
      imagePreview(imgRef.current, completeCrop, file).then((newFile) => {
        setCropFile(newFile);
        setPreview(URL.createObjectURL(newFile));
      });
    }
  };

  const handleReset = () => {
    setCrop(null);
    setCompleteCrop({});
    setCropFile(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="editPageContainer">
      <Heading>Edit Image</Heading>
      <div className="buttonContainer">
        <button type="button" onClick={handleSave}>
          <BiSave />
          Save
        </button>
        <button type="button" onClick={handleReset}>
          <BiReset />
          Reset
        </button>
      </div>
      <div className="imgContainer">
        {tool ? (
          <ToolEl
            {...{
              imgRef,
              rotation,
              setRotation,
              completeCrop,
              setCompleteCrop,
              crop,
              setCrop,
            }}
          />
        ) : (
          <img src={preview} alt="preview-image" />
        )}
      </div>
      <Tools handleChange={handleChange} />
    </div>
  );
};

export default EditPage;
