// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let target = "#a";
	_html(`<div id=a></div><div id=b></div><button id=go>go</button>${_el_mark($scope0_id, "#button/0")}`);
	const $portal_target = target;
	_portal_attr($portal_target, "data-mode", "first");
	_portal_resume($scope0_id, 0, 1, { "Portal:0": $portal_target }, 1, "Portal:0");
	const $portal_target2 = target === "#a" ? "#b" : "#a";
	_portal_attr($portal_target2, "data-mode", "second");
	_portal_resume($scope0_id, 0, 1, { "Portal:1": $portal_target2 }, 1, "Portal:1");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { target }, "__tests__/template.marko", 0, { target: "1:6" });
}, 1);
