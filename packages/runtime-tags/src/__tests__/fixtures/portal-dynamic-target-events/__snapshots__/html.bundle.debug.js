// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let target = "#a";
	let hits = 0;
	_html(`<button id=a>A</button><button id=b>B</button><button id=swap>Swap</button>${_el_mark($scope0_id, "#button/0")}`);
	const $portal_target = target;
	_html(`<output>${_text_mark($scope0_id, "#text/1", hits)}</output>`);
	_script($scope0_id, "__tests__/template.marko_0_target#2_hits#3");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		target,
		hits
	}, "__tests__/template.marko", 0, {
		target: "1:6",
		hits: "2:6"
	});
}, 1);
