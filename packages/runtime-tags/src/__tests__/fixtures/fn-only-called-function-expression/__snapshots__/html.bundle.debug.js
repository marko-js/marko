// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const get = function() {
		return "v:" + input.title;
	};
	let x = get();
	_html(`<output id=out></output><button class=call>call</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { x }, "__tests__/template.marko", 0, { x: "3:6" });
}, 1);
