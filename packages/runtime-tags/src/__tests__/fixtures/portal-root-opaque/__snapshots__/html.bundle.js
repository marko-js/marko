// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let cls = "extra";
	let sty = "color: red";
	const $portal_class = _portal_class("body", cls);
	const $portal_style = _portal_style("body", sty);
	_portal_resume($scope0_id, "a0", $portal_class || $portal_style, {
		"S0": $portal_class,
		"S1": $portal_style
	}, 1);
	_html(`<button id=swap>Swap</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
