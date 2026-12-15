import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableQuestion = ({ item, onEdit, onDelete }) => {
  const {
    attributes, //provides accessibility-reated attributes and keyboard interaction support.
    listeners, //these are the event handlers responsible for detecting drag interactions. We attach them to the drag handle btn, so users can drag using it.
    setNodeRef, //Connects the actual q card DOM element to dnd-kit. it needs this ref to track the element's position & dimensions
    transform, //controls the question's movement
    transition, //makes position changes smooth
  } = useSortable({ id: item.id }); //this registers the current question with dnd-kit, every q must have unique id to identify

  const style = {
    transform: CSS.Transform.toString(transform),
    transition, //converts dnd-kit's tranform object into a CSS-compatible string
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="border border-brand rounded-lg p-4"
    >
      <div className="flex justify-between items-center">
        <h2 className="font-bold">
          {item.title}
          {item.required && <span>*</span>}
        </h2>

        <button
          type="button"
          {...listeners}
          className="cursor-grab active:cursor-grabbing"
        >
          ⠿
        </button>
      </div>

      <p>{item.type}</p>

      {item.type === "Multiple Choice" &&
        (item.options || []).map((option, index) => (
          <p key={index}>{option}</p>
        ))}

      <div className="flex gap-5 mt-3">
        <button type="button" onClick={() => onEdit(item)}>
          Edit question
        </button>

        <button type="button" onClick={() => onDelete(item.id)}>
          Delete question
        </button>
      </div>
    </div>
  );
};

export default SortableQuestion;
