// tags/child.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b0: "b0; ; ",
	b: "b;b%;<!><!><!>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_tag = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", input.tag, {}, 2, _content_resume("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", input.note, $wg__input_note * 2, $scope0_reason, 2));
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "b1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "b2", "e"), { e: input.note })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_tag || _unfilled_if($scope0_reason, 2)) && input.note,
		f: _write_if($scope0_reason, 2) && $input_note__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_tag && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b2", "e");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>swap</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let tag = "b";
	_html(`<button>swap</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	child_default({
		tag,
		note: input.note
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", tag);
	_scope($scope0_id, {
		f: tag,
		b: _existing_scope($childScope)
	});
}, 1);
