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
      className="bg-surface p-5 hover:shadow-md transition"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="min-w-0">
          <h2 className="font-semibold text-text-primary text-lg break-words">
            {item.title} {item.required && (
              <span className="text-brand ml-1">*</span>
            )}
          </h2>

          <span className="inline-block mt-2 bg-brand-light text-brand text-xs font-medium px-3 py-1 rounded-full">{item.type}</span>
        </div>

        <button
          type="button"
          {...listeners}
          className="text-brand text-2xl cursor-grab active:cursor-grabbing hover:bg-brand-light rounded-lg px-2"
          title="Drag to reorder"
        >⠿</button>
      </div>

      {item.type === "Multiple Choice" && (
        <div className="mt-4 flex flex-col gap-2">
          {item.options?.map((option, index) => (
            <div key={index} className="flex items-center gap-3 text-text-primary">
              <span className="w-4 h-4 rounded-full border border-brand shrink-0" />
              <p>{option}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="bg-brand-light text-brand px-4 py-2 rounded-lg font-medium hover:bg-brand hover:text-fuchsia-100 transition"
        >Edit question</button>

        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="text-brand border border-brand px-4 py-2 rounded-lg font-medium hover:bg-brand hover:text-fuchsia-100 transition"
        >Delete question</button>
      </div>
    </div>
  );
};

export default SortableQuestion;