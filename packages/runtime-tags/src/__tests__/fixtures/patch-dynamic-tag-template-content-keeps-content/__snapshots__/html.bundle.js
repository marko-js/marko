// tags/box.marko
_shells({ b: "b;D%;<section><!></section>" });
var box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// tags/frame.marko
_shells({
	c0: "c0 !c1",
	c: "c;b%;<!><!><!>"
});
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_kept = _client_guard($scope0_reason, 2), $ui__input_box = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_kept__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", input.box, {}, 10, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let shown = input.kept;
		_html(`<button>close</button>${_el_mark($scope1_id, "a")}`);
		_dynamic_tag($scope1_id, "b", _client_renders($scope0_reason, 2) ? 0 : shown, {}, 2, 0, 0, 1, $cg__input_kept << 1, 0, 1);
		_script($scope1_id, "c1");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "c2", $cg__input_kept);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_kept__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_kept && "c2");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.kept) && _patch_subscribers($scope0_id, "c3", "e"), { e: input.kept })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_box || _unfilled_if($scope0_reason, 2)) && input.kept,
		f: _write_if($scope0_reason, 2) && $input_kept__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_box && _patch_write($scope0_id, "xe", input.kept, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "c3", "e");
});

// tags/plain.marko
_shells({ d: "d,<p>none</p>" });
var plain_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>none</p>");
});

// template.marko
_shells({
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Kept = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a3", "d"), { d: input.note })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.on ? frame_default : plain_default, {
		box: box_default,
		kept: Kept
	}, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_on && _patch_write($scope0_id, "wf", Kept, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a2");
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.note,
		f: $ui__input_on && Kept,
		h: _write_if($scope0_reason, 1) && $input_note__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "d");
}, 1);
