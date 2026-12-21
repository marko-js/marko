// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let clickCount = 0;
	_html(`<div><button id=button>0</button>${_el_mark($scope0_id, "#button/0")}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect/clickCount#1");
	_scope($scope0_id, { clickCount }, "__tests__/template.marko", 0, { clickCount: "2:8" });
}, 1);
