// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const get = () => "v:0";
	_html("<output id=out></output>");
	_for_of([get()], (v) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_scope($scope1_id, { c: v });
	}, 0, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { c: n });
}, 1);
