// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 0;
	let prev = false;
	_html(`<div>x=<span>${_text_mark($scope0_id, "#text/0", x)}</span>, was=${_text_mark($scope0_id, "#text/1", prev, 2)}</div><button id=increment>Increment</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect/x#1");
	_scope($scope0_id, { x }, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
