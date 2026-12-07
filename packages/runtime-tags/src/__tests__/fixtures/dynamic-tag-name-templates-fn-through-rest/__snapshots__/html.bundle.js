// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.getRef });
});

// tags/keeper.marko
function refOf(rest) {
	return rest.getRef();
}
var keeper_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { label, ...rest } = input;
	const ref = refOf(rest);
	_html(`<button>${_text_mark($scope0_id, "b", label, _write_guard($scope0_reason, 0))}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, { g: ref });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", input.keep ? keeper_default : child_default, {
		label: "keep",
		getRef: _resume_scoped(function() {
			return el;
		}, "a0", $scope0_id)
	}, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {});
}, 1);
