import { useMemo, useState, type ChangeEvent, type CSSProperties } from 'react'
import './App.css'
import { fitPanelsOnRoof } from './math'

const scale = 15;

function App() {
  const [panelWidth, setPanelWidth] = useState<number>(1)
  const [panelHeight, setPanelHeight] = useState<number>(1)
  const [roofWidth, setRoofWidth] = useState<number>(10)
  const [roofHeight, setRoofHeight] = useState<number>(10)

  const handlePanelWidth = (e: ChangeEvent<HTMLInputElement>) => setPanelWidth(parseInt(e.target.value))
  const handlePanelHeight = (e: ChangeEvent<HTMLInputElement>) => setPanelHeight(parseInt(e.target.value))
  const handleRoofWidth = (e: ChangeEvent<HTMLInputElement>) => setRoofWidth(parseInt(e.target.value))
  const handleRoofHeight = (e: ChangeEvent<HTMLInputElement>) => setRoofHeight(parseInt(e.target.value))

  const panelOrientations = useMemo(() => fitPanelsOnRoof({ width: panelWidth, height: panelHeight }, { width: roofWidth, height: roofHeight }), [panelHeight, panelWidth, roofHeight, roofWidth])

  const limits = { min: 1, max: 80 };
  return (
    <>
      <div id="form">
        <form>
          <div>
            <h1>Panels</h1>
            <label htmlFor="panel-width">Width</label>
            <input name="panel-width" type="number" value={panelWidth} onChange={handlePanelWidth} {...limits} />
            <label htmlFor="panel-height">Height</label>
            <input name="panel-height" type="number" value={panelHeight} onChange={handlePanelHeight} {...limits} />
          </div>
          <div>
            <h1>Roof</h1>
            <label htmlFor="roof-width">Width</label>
            <input name="roof-width" type="number" value={roofWidth} onChange={handleRoofWidth} {...limits} />
            <label htmlFor="roof-height">Height</label>
            <input name="roof-height" type="number" value={roofHeight} onChange={handleRoofHeight} {...limits} />
          </div>
        </form>
      </div>
      <br />
      <div className="roof" style={{ width: `${roofWidth * 15}px`, height: `${roofHeight * 15}px` }}>
        <div>
          <PanelFill width={panelWidth}
            height={panelHeight}
            verticalCount={panelOrientations.regularPlacement.vertical}
            horizontalCount={panelOrientations.regularPlacement.horizontal} />
        </div>
        <div style={{ position: 'absolute', top: `${panelHeight * panelOrientations.regularPlacement.vertical * 15}px` }}>
          <PanelFill width={panelHeight}
            height={panelWidth}
            verticalCount={panelOrientations.rotatedPlacement.vertical}
            horizontalCount={panelOrientations.rotatedPlacement.horizontal}
          />
        </div>
      </div>
    </>
  )
}

function PanelFill({ width, height, verticalCount, horizontalCount }: { width: number, height: number, verticalCount: number, horizontalCount: number }) {
  const style = (row: number, col: number): CSSProperties => {
    const widthInPx = width * scale;
    const heightInPx = height * scale;
    const leftOffset = col * widthInPx;
    const topOffset = row * heightInPx

    return {
      width: `${widthInPx}px`,
      height: `${heightInPx}px`,
      left: `${leftOffset}px`,
      top: `${topOffset}px`
    };
  }
  return (
    <>
      {Array.from({ length: verticalCount }).flatMap((_, row) => {
        return Array.from({ length: horizontalCount }).map((_, col) => (
        <div key={`${row}-${col}`} className="panel" style={style(row, col)}/>)
        )
      })}
    </>
  )
}

export default App
