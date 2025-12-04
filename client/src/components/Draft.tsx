
import DraftInfo from "../../../shared/DraftInfo.ts"
import { Collapse } from 'reactstrap'
import { BsFillTriangleFill } from 'react-icons/bs';
import { IconContext } from "react-icons";
import "./draft.css";

export interface DraftProps {
	info: DraftInfo,
	isOpen: boolean,
	onClick: () => void,
}

export default function Draft(draftProps: DraftProps) {

	const info: DraftInfo = draftProps.info

	const handleToggleTriangleClick = () => {
		draftProps.onClick();
	}

	return (<>
		<div className="summary">
			<div className="number"> {info.draftNumber} </div>
			<span className="date"> {new Date(info.date).toLocaleDateString()} </span>
			<a href={info.cubeUrl}> {info.cubeName} </a>
			<span className="record"> {info.record} </span>
			<IconContext.Provider value={{ color: "blue", className: "toggleTriangle" + ((draftProps.isOpen) ? " isOpen" : "") }}>
				<div onClick={handleToggleTriangleClick}>
					<BsFillTriangleFill />
				</div>
			</IconContext.Provider>
		</div>
		<Collapse isOpen={draftProps.isOpen}>
			<div className="detail">
				<a href={info.decklistImagePath}>
					<img src={info.decklistImagePath} alt={`Decklist for draft #${info.draftNumber}`} />
				</a>
				<p className="notes">{info.notes}</p>
			</div>
		</Collapse>
	</>)
}