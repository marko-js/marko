// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<title>Count is ${_escape(count)}</title>${_el_mark($scope0_id, "#title/0")}<button>+</button>${_el_mark($scope0_id, "#button/1")}<div></div>${_el_mark($scope0_id, "#div/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect/count#0");
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
