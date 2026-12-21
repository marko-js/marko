// tags/keep.marko
_shells({ c: "c !c0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "c0");
	$fg__input_content && _patch_render($scope0_id, "c2", "e");
	_patch_let($scope0_id, "c1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/card.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b0: "b0",
	b: "b;b%;<!><!><!>"
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $wg__input_count = _write_guard($scope0_reason, 3), $cg__input_count = _client_guard($scope0_reason, 3), $ui__input_on = _unfilled_if($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_count__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? keep_default : "div", {}, 2, _content_resume("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)} ${_text_mark($scope1_id, "b", input.count, $wg__input_count * 2, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b1", $cg__input_note);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b2", $cg__input_count);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "b1", $wg__input_note || $wg__input_count), $cg__input_count && "b2", $wg__input_note || $wg__input_count);
		$wg__input_note || $wg__input_count || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "b3", "e"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.count) && _patch_subscribers($scope0_id, "b4", "f")), {
		f: input.count,
		e: input.note
	})]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.count,
		g: _write_if($scope0_reason, 2) && $input_note__closures,
		h: _write_if($scope0_reason, 3) && $input_count__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b3", "e"), _filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xf", input.count, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "b4", "f"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` D l/${_w0}&b`)("b%c")};${((_w0) => `<button> </button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(134 | (_updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 1) << 5));
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	card_default({
		on: input.on,
		note: input.note,
		count
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		h: count,
		c: _existing_scope($childScope)
	});
}, 1);
