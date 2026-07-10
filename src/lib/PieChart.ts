import * as d3 from "d3"
// This code is adapted from Observable's Pie Chart example, which is licensed under the ISC license. The original code can be found at https://observablehq.com/@d3/pie-chart
// Copyright 2018-2023 Observable, Inc.
// Released under the ISC license.
// https://observablehq.com/@d3/pie-chart
type SliceDatum = {
  name: string
  value: number
  colour: string
}

//global variables
const strokeWidth = 2
const strokeWidthHover = 4

export default function pieChart(data: Array<SliceDatum>) {
  // Specify the chart’s dimensions.
  const width = 800
  const height = Math.min(width, 800)
  const radius = Math.min(width, height) / 2 - 1
  const viewPaddingX = 100
  const viewPaddingY = 200
  const connectorLineLength = 30
  const labelFontSize = Math.max(11, radius * 0.06)

  // Create the pie layout and arc generator.
  const pie = d3.pie<SliceDatum>()
      .sort(null)
      .value(d => d.value)

  const arc = d3.arc<d3.PieArcDatum<SliceDatum>>()
      .innerRadius(0)
      .outerRadius(radius)

  // Fixed-radius ring used only to compute connector points outside the pie.
  const outerArc = d3.arc<d3.PieArcDatum<SliceDatum>>()
      .innerRadius(radius + 24)
      .outerRadius(radius + 24)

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
      .attr("id", d => `flavour-slice-${flavourKey(d.data.name)}`)
      .attr("class", "flavour-slice")
      .attr("fill", d => d.data.colour)
      .attr("d", arc)
      .on("mouseover", onMouseOverSlice)
      .on("mouseout", onMouseOutSlice)

  // Draw connector lines from each slice toward an outer arc.
  svg.append("g")
    .attr("fill", "none")
    .attr("stroke", "#444")
    .attr("stroke-width", 2)
    .selectAll("polyline")
    .data(arcs)
    .join("polyline")
      .attr("class", "flavour-connector")
      .attr("id", d => `flavour-connector-${flavourKey(d.data.name)}`)
      .attr("points", d => {
        const p0 = arc.centroid(d)
        const p1 = outerArc.centroid(d)
        const p2 = connectorEndPoint(d)

        return [p0, p1, p2].map(point => point.join(",")).join(" ")
      })
      .on("mouseover", onMouseOverSlice)
      .on("mouseout", onMouseOutSlice)

  // Add flavour labels at the end of each connector line.
  svg.append("g")
    .attr("fill", "#1f1f1f")
    .attr("font-size", labelFontSize)
    .selectAll("text")
    .data(arcs)
    .join("text")
      .attr("class", "flavour-label")
      .attr("id", d => `flavour-label-${flavourKey(d.data.name)}`)
      .attr("x", d => connectorEndPoint(d)[0])
      .attr("y", d => connectorEndPoint(d)[1])
      .attr("dy", "0.35em")
      .attr("text-anchor", d => ((d.startAngle + d.endAngle) / 2) < Math.PI ? "start" : "end")
      .attr("dx", d => ((d.startAngle + d.endAngle) / 2) < Math.PI ? 4 : -4)
      .text(d => d.data.name)
      .on("mouseover", onMouseOverSlice)
      .on("mouseout", onMouseOutSlice)

  return svg.node()
}

function flavourKey(name: string){
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

function onMouseOverSlice(event: MouseEvent, d: d3.PieArcDatum<SliceDatum>) {
  d3.select(`#flavour-connector-${flavourKey(d.data.name)}`).attr("stroke-width", strokeWidthHover)
  d3.select(`#flavour-label-${flavourKey(d.data.name)}`).attr("text-decoration", "underline")
}

function onMouseOutSlice(event: MouseEvent, d: d3.PieArcDatum<SliceDatum>) {
  d3.select(`#flavour-connector-${flavourKey(d.data.name)}`).attr("stroke-width", strokeWidth)
  d3.select(`#flavour-label-${flavourKey(d.data.name)}`).attr("text-decoration", "none")
}
