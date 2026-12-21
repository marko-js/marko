// tags/later.marko
const $setup = [[["Pa", "b1"]]];
_shells({
	b1: "b1 !b0; b%;<button>open</button><!><!>",
	b: [$setup, ";b%;<!><!><!>"]
});
var later_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", Promise.resolve(input.content), (Content) => {
		const $scope1_id = _scope_id(), $fg__input_content = _filled_guard($scope0_reason, 0);
		$fg__input_content && _patch_write($scope1_id, "xd", Content, !_server_guard($scope0_reason, 0));
		let open = false;
		_html(`<button>open</button>${_el_mark($scope1_id, "a")}`);
		_if(() => {}, $scope1_id, "b");
		_script($scope1_id, "b0");
		$fg__input_content && _patch_render($scope1_id, "b3", "d");
		_patch_let($scope1_id, "b2", open);
		_scope($scope1_id, {
			d: Content,
			e: open
		});
	}, 1, 0, 1, $scope0_reason, 0);
});

// template.marko
_shells({
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? later_default : "div", {}, 2, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "a2", "e"), { e: input.note })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		f: _write_if($scope0_reason, 2) && $input_note__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a2", "e");
}, 1);
