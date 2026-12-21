// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const get = () => "v:" + input.title;
	const wrap = () => get();
	_html("<output id=out></output>");
	_for_of([wrap()], (v) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, { v }, "__tests__/template.marko", "4:2", { v: "4:6" });
	}, 0, $scope0_id, "#text/0", $wg__input_title, $wg__input_title, 0, 0, 1);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
