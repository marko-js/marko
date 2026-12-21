// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const get = () => "v:" + n;
	_html("<output id=out></output>");
	_for_of([get()], (v) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { v }, "__tests__/template.marko", "4:2", { v: "4:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "2:6" });
}, 1);
