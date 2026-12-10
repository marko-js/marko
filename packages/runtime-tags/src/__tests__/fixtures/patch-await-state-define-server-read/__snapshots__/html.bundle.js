// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!>:<!></em>";
const $setup = [[["Pb", "a4"]], ["a2"]];
_shells({
	a4: `a4 >a>;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}`,
	a: [$setup, "; b%;<button class=open>inc</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "a")}`);
	const Row = { content: _content("a0", (r) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__r_v = _write_guard($scope1_reason, 0);
		_html(`<em>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}:${_text_mark($scope1_id, "b", r.v, $wg__r_v * 2, $scope1_reason, 0)}</em>`);
		$cg__input_label && _patch_render($scope1_id, "a1");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label && _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label || $wg__r_v);
		$wg__input_label || $wg__r_v || _resume_branch($scope1_id);
	}, $scope0_id) };
	_await($scope0_id, "b", Promise.resolve(n), (x) => {
		const $scope2_id = _scope_id();
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope2_id, "a", 0, 0, $scope0_id);
		Row.content({ v: x });
		_patch_child_end($childScope, $scope0_id);
		_scope($scope2_id, { a: _existing_scope($childScope) });
	}, 1, 1, 1);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		f: n,
		g: $wi__input_label && $input_label__closures
	});
}, 1);
