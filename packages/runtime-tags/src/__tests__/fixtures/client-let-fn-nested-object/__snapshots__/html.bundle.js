// tags/outer.marko
var outer_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const obj2 = { obj: { f: input.fmt } };
	_html(`<p>${_text_mark($scope0_id, "a", obj2.obj.f(input.label), _write_guard($scope0_reason, 0))}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, { i: obj2.obj });
});

// template.marko
function $fn(v) {
	return "f-" + v;
}
_resume("a0", $fn);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const fn = $fn;
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id();
	outer_default({
		fmt: fn,
		label: input.label
	});
	_write_if($scope0_reason, 0) && _scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
