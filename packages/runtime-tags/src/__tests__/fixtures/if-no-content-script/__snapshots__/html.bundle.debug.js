// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (!count) {
			const $scope1_id = _scope_id();
			_script($scope1_id, "__tests__/template.marko/effect#1", 0);
			_scope($scope1_id, {}, "__tests__/template.marko", "5:1");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:5" });
}, 1);
