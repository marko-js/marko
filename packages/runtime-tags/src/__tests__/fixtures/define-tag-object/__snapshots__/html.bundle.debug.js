// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	const myObj = {
		foo: 1,
		bar: x + 1
	};
	_html(`<div>${_text_mark($scope0_id, "#text/0", JSON.stringify(myObj))}</div><button>${_text_mark($scope0_id, "#text/2", x)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { x }, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
