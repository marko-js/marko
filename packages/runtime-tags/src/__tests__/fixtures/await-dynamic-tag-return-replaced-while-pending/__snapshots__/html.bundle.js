// tags/other.marko
var other_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "a")}`);
	const $return = Promise.resolve(n);
	_script($scope0_id, "b0");
	_scope($scope0_id, { b: n });
	return $return;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $inputshowother_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", input.show && other_default, {});
	_var($scope0_id, "b", $inputshowother_scope, "a0");
	_await($scope0_id, "c", v, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x)}</p>`);
		_script($scope1_id, "a1");
		_scope($scope1_id, { c: x });
	});
	_scope($scope0_id, {});
}, 1);
