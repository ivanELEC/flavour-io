import * as d3 from "d3"
// Copyright 2018-2023 Observable, Inc.
// Released under the ISC license.
// https://observablehq.com/@d3/pie-chart
export default function PieChart(data: Array<{name: string, value: number}>) {
  // Specify the chart’s dimensions.
  const width = 928
  const height = Math.min(width, 500)


  // Create the pie layout and arc generator.

  const pie = d3.pie()
      .sort(null)
      // @ts-expect-error: d3.js is not typed correctly for this function
      .value(d => d.value)

  const arc = d3.arc()
      .innerRadius(0)
      .outerRadius(Math.min(width, height) / 2 - 1)

  // @ts-expect-error: d3.js is not typed correctly for this function
  const arcs = pie(data)

  // Create the SVG container.
  const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [-width / 2, -height / 2, width, height])
      .attr("style", "max-width: 100% height: auto font: 10px sans-serif")

  // Add a sector path for each value.
  svg.append("g")
    .selectAll("path")
    .data(arcs)
    // @ts-expect-error: d3.js is not typed correctly for this function
    .attr("stroke", d => d.data.colour)
    .join("path")
      // @ts-expect-error: d3.js is not typed correctly for this function
      .attr("id", d => `flavour-slice-${d.data.name}`)
      // @ts-expect-error: d3.js is not typed correctly for this function
      .attr("fill", d => d.data.colour)
      .attr("fill-opacity", "100%")
      .on("mouseover", (event) => {
        event.currentTarget.setAttribute("fill-opacity", "80%")
      })
      .on("mouseout", (event) => {
        event.currentTarget.setAttribute("fill-opacity", "100%")
      })
      // @ts-expect-error: d3.js is not typed correctly for this function
      .attr("d", arc)

  return svg.node()
}
