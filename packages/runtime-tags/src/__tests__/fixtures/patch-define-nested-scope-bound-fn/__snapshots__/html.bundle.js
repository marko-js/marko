// template.marko
const $Inner_content__walks = " D l";
const $Inner_content__template = "<button> </button>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks);
const $Outer_content__template = $Inner_content__template;
_shells({ a: `a !;${((_w0) => `/${_w0}&D l`)($Outer_content__walks)};${((_w0) => `${_w0}<p> </p>`)($Outer_content__template)}` });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const Inner = { content: _content("a1", ({ fn, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button>${_text_mark($scope1_id, "b", label, _write_guard($scope1_reason, 1), $scope1_reason, 1)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, { e: fn });
	}, $scope0_id) };
	const Outer = { content: _content("a3", ({ fn, label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_set_scope_reason(2 | _updates_from($scope2_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		Inner.content({
			fn,
			label
		});
		_patch_child_end();
		_scope($scope2_id, { a: _existing_scope($childScope) });
	}, $scope0_id) };
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	Outer.content({
		fn: _resume_scoped(function() {
			n++;
		}, "a0", $scope0_id),
		label: input.label
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "b", n)}</p>`);
	_patch_let($scope0_id, "a4", n);
	_scope($scope0_id, {
		f: n,
		a: _existing_scope($childScope2)
	});
}, 1);
