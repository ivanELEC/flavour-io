import * as d3 from "d3"
// This code is adapted from Observable's Pie Chart example, which is licensed under the ISC license. The original code can be found at https://observablehq.com/@d3/pie-chart
// Copyright 2018-2023 Observable, Inc.
// Released under the ISC license.
// https://observablehq.com/@d3/pie-chart
type SliceDatum = {
  key:string
  name: string
  value: number
  colour: string
}

//global variables
const strokeWidth = 2
const strokeWidthHover = 4
const width = 800
const height = Math.min(width, 800)
const radius = Math.min(width, height) / 2 - 1
const viewPaddingX = 250
const viewPaddingY = 200
const connectorLineLength = 50
const labelFontSize = Math.max(11, radius * 0.06)

// Create the pie layout and arc generator.
const pie = d3.pie<SliceDatum>()
    .sort(null)
    .value(d => d.value)

const arc = d3.arc<d3.PieArcDatum<SliceDatum>>()
    .innerRadius(0)
    .outerRadius(radius)

export default function pieChart(data: Array<SliceDatum>) {
  // Fixed-radius ring used only to compute connector points outside the pie.
  const outerArc = d3.arc<d3.PieArcDatum<SliceDatum>>()
      .innerRadius(radius + connectorLineLength)
      .outerRadius(radius + connectorLineLength)

  const connectorEndPoint = (d: d3.PieArcDatum<SliceDatum>): [number, number] => {
    const midAngle = (d.startAngle + d.endAngle) / 2
    const [x, y] = outerArc.centroid(d)
    return [x + (midAngle < Math.PI ? connectorLineLength : -connectorLineLength), y]
  }

  const arcs = pie(data)

  // Create the SVG container.
  const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [
        -width / 2 - viewPaddingX,
        -height / 2 - viewPaddingY,
        width + 2 * viewPaddingX,
        height + 2 * viewPaddingY
      ])
      .attr("style", "max-width: 100% height: auto font: 10px sans-serif")

  // Add a sector path for each value.
  svg.append("g")
    .selectAll("path")
    .data(arcs)
    .attr("stroke", d => d.data.colour)
    .join("path")
      .attr("id", d => `flavour-slice-${d.data.key}`)
      .attr("class", "flavour-slice")
      .attr("fill", d => d.data.colour)
      .attr("d", arc)
      .on("mouseover", onMouseOverSlice)
      .on("mouseout", onMouseOutSlice)
      .on("click", onClickSlice)
  // Draw connector lines from each slice toward an outer arc.
  svg.append("g")
    .attr("fill", "none")
    .attr("stroke", "var(--color-text)")
    .attr("stroke-width", 2)
    .selectAll("polyline")
    .data(arcs)
    .join("polyline")
      .attr("class", "flavour-connector")
      .attr("id", d => `flavour-connector-${d.data.key}`)
      .attr("points", d => {
        const p0 = arc.centroid(d)
        const p1 = outerArc.centroid(d)
        const p2 = connectorEndPoint(d)

        return [p0, p1, p2].map(point => point.join(",")).join(" ")
      })
      .on("mouseover", onMouseOverSlice)
      .on("mouseout", onMouseOutSlice)
      .on("click", onClickSlice)

  // Add flavour labels at the end of each connector line.
  svg.append("g")
    .attr("font-size", labelFontSize)
    .selectAll("text")
    .data(arcs)
    .join("text")
      .attr("fill", "var(--color-text)")
      .attr("class", "flavour-label")
      .attr("id", d => `flavour-label-${d.data.key}`)
      .attr("x", d => connectorEndPoint(d)[0])
      .attr("y", d => connectorEndPoint(d)[1])
      .attr("dy", "0.35em")
      .attr("text-anchor", d => ((d.startAngle + d.endAngle) / 2) < Math.PI ? "start" : "end")
      .attr("dx", d => ((d.startAngle + d.endAngle) / 2) < Math.PI ? 4 : -4)
      .text(d => d.data.name)
      .on("mouseover", onMouseOverSlice)
      .on("mouseout", onMouseOutSlice)
      .on("click", onClickSlice)

  return svg.node()
}

function onMouseOverSlice(event: MouseEvent, d: d3.PieArcDatum<SliceDatum>) {
  d3.select(`#flavour-connector-${d.data.key}`).attr("stroke-width", strokeWidthHover)
  d3.select(`#flavour-label-${d.data.key}`).attr("text-decoration", "underline")
}

function onMouseOutSlice(event: MouseEvent, d: d3.PieArcDatum<SliceDatum>) {
  d3.select(`#flavour-connector-${d.data.key}`).attr("stroke-width", strokeWidth)
  d3.select(`#flavour-label-${d.data.key}`).attr("text-decoration", "none")
}

function onClickSlice(event: MouseEvent, d: d3.PieArcDatum<SliceDatum>) {
  pullSliceOut(d, radius)
  // Emit a custom event with the selected flavour key as the detail.
  const emittedEvent = new CustomEvent("flavourSelected", { detail: d.data.key })
  document.dispatchEvent(emittedEvent)
}

function pullSliceOut(d: d3.PieArcDatum<SliceDatum>, radius: number){
  const slice = d3.select<SVGPathElement, d3.PieArcDatum<SliceDatum>>(
    `#flavour-slice-${d.data.key}`,
  )
  const baseRadius = radius
  const expandedRadius = radius * 1.1
  const wasExpanded = slice.classed("is-expanded")
  const from = wasExpanded ? expandedRadius : baseRadius
  const to = wasExpanded ? baseRadius : expandedRadius
  slice
    .classed("is-expanded", !wasExpanded)
    .transition()
    .duration(250)
    .attrTween("d", (datum) => {
      const r = d3.interpolateNumber(from, to)
      return (t) =>
        d3.arc<d3.PieArcDatum<SliceDatum>>()
          .innerRadius(0)
          .outerRadius(r(t))(datum) ?? ""
    })
}
