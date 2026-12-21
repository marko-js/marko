// tags/card.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/panel.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c0: "c0",
	c: "c;b%;<!><!><!>"
});
var panel_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 3), $cg__input_note = _client_guard($scope0_reason, 3), $ui__input_on = _unfilled_if($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.title, $wg__input_title, $scope0_reason, 2)} ${_text_mark($scope1_id, "b", input.note, $wg__input_note * 2, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "c1", $cg__input_title);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "c2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_title && "c1", $wg__input_title || $wg__input_note), $cg__input_note && "c2", $wg__input_title || $wg__input_note);
		$wg__input_title || $wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.title) && _patch_subscribers($scope0_id, "c3", "e"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "c4", "f")), {
		f: input.note,
		e: input.title
	})]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.title,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		g: _write_if($scope0_reason, 2) && $input_title__closures,
		h: _write_if($scope0_reason, 3) && $input_note__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "c3", "e"), _filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "c4", "f"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({
		on: input.on,
		title: "fixed",
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
