// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a href=/next>${_text_mark($scope0_id, "b", input.pending ? "going" : "idle", _write_guard($scope0_reason, 0))}</a>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: input.go });
});

// template.marko
function $goFn2() {
	return new Promise(() => {});
}
_resume("a0", $goFn2);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $goFn = $goFn2;
	let [go, pending] = _action($scope0_id, "a1");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({
		go,
		pending
	});
	_scope($scope0_id, {
		b: $goFn,
		a: _existing_scope($childScope)
	});
}, 1);
