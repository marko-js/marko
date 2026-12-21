// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let end = 4;
	_for_to(end, 2, 1, (n) => {
		const $scope1_id = _scope_id();
		_html(`<button>n=${_escape(n)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_scope($scope0_id, { end }, "__tests__/template.marko", 0, { end: "3:6" });
}, 1);
