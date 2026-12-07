// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.getRef });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	const Keeper = { content: _content_resume("a2", ({ getRef }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const ref = getRef();
		_html(`<button>keep</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a3");
		_scope($scope1_id, { e: ref });
	}, $scope0_id) };
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", input.keep ? Keeper : child_default, { getRef: _resume_scoped(function() {
		return el;
	}, "a0", $scope0_id) }, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && Keeper });
}, 1);
