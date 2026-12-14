// child.marko
const $template = "<b> </b>";
const $setup$1 = [[]];
_shells({ a: "a;D ;<b> </b>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush$1, "_a");
const $setup = [[["Pb", "b3"]]];
_shells({
	b3: [[
		[],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("D l")};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	b: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let n = 0;
	let p = resolveAfter("x");
	_dynamic_tag($scope0_id, "a", $Child_withLoadAssets, { label: "static" });
	_await($scope0_id, "b", p, (v) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "b", 1);
		$Child_withLoadAssets({ label: input.label });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { b: _existing_scope($childScope) }), $cg__input_label && "b0", 0);
		_resume_branch($scope1_id);
	}, 1, 1, 1);
	_patch_let($scope0_id, "b1", n);
	_patch_let($scope0_id, "b2", p);
	_scope($scope0_id, { h: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures });
}, 1);
