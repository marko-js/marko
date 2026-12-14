// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let target = "#a";
	_html(`<div id=a></div><div id=b></div><button id=go>go</button>${_el_mark($scope0_id, "a")}`);
	const $portal_target = target;
	_portal_attr($portal_target, "data-mode", "first");
	_portal_resume($scope0_id, 0, 1, { "S0": $portal_target }, 1, "S0");
	const $portal_target2 = "#b";
	_portal_attr($portal_target2, "data-mode", "second");
	_portal_resume($scope0_id, 0, 1, { "S1": $portal_target2 }, 1, "S1");
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: target });
}, 1);
