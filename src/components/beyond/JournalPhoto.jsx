import { useRef } from "react";
import Icon from "../ui/Icon";

const ALT = "A notebook page with daily habits down the side and a tick or a cross for every day";

/* The habit tracker, cropped on the page and shown whole in a pop-up. The browser's own
   dialog keeps the keyboard inside, closes on Escape and hands focus back. */
export default function JournalPhoto({ src }) {
  const dialogRef = useRef(null);
  const openPhoto = () => dialogRef.current.showModal();
  const closePhoto = () => dialogRef.current.close();

  /* The dark area around the photo belongs to the dialog itself, so a press on it closes. */
  const closeFromBackdrop = (event) => {
    if (event.target === dialogRef.current) closePhoto();
  };

  return (
    <>
      <button type="button" className="journal-photo" onClick={openPhoto} aria-haspopup="dialog">
        <img src={src} alt={ALT} width={900} height={869} loading="lazy" decoding="async" />
        <span className="journal-hint">
          <Icon name="plus" size={16} /> See the full page
        </span>
      </button>
      <dialog ref={dialogRef} className="photo-dialog" aria-label="Habit tracker" onClick={closeFromBackdrop}>
        <img src={src} alt={ALT} width={900} height={869} loading="lazy" decoding="async" />
        <button type="button" className="photo-close" onClick={closePhoto} aria-label="Close the photo">
          <Icon name="close" size={20} />
        </button>
      </dialog>
    </>
  );
}
