// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let target = "#a";
	let hits = 0;
	let enabled = true;
	_html(`<button id=a>A</button><button id=b>B</button><button id=swap>Swap</button>${_el_mark($scope0_id, "#button/0")}<button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	const $portal_target = target;
	_portal_resume($scope0_id, 0, 1, { "Portal:1": $portal_target }, 1, "Portal:1");
	_html(`<output>${_text_mark($scope0_id, "#text/2", hits)}</output>`);
	_script($scope0_id, "__tests__/template.marko_0_hits#5_enabled#6");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		target,
		hits,
		enabled
	}, "__tests__/template.marko", 0, {
		target: "1:6",
		hits: "2:6",
		enabled: "3:6"
	});
}, 1);
