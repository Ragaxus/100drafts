
import DraftSummaryProps from "../../../shared/DraftSummaryProps.ts"

export default function DraftSummary(summaryProps: DraftSummaryProps) {
	return (<div className="summary">
			<span className="number"> {summaryProps.draftNumber} </span>
			<span className="date"> {summaryProps.date.toLocaleDateString()} </span>
			<a href={summaryProps.cubeUrl}> {summaryProps.cubeName} </a>
			<span className="record"> {summaryProps.record} </span>
	</div>)
}