// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let cls = "extra";
	let sty = "color: red";
	const $portal_class = _portal_class("body", cls);
	const $portal_style = _portal_style("body", sty);
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", $portal_class || $portal_style, {
		"Portal:0": $portal_class,
		"Portal:1": $portal_style
	}, 1);
	_html(`<button id=swap>Swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
