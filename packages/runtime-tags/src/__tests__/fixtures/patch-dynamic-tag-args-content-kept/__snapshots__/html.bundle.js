// template.marko
_shells({
	a2: "a2 !a3",
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_flat = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Fold = { content: _content_resume("a2", (label, { content }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_patch_write($scope2_id, "xg", content);
		let open = false;
		_html(`<button>${_text_mark($scope2_id, "b", label, 1, 4, 0)}</button>${_el_mark($scope2_id, "a")}`);
		_if(() => {}, $scope2_id, "c");
		_script($scope2_id, "a3");
		_patch_render($scope2_id, "a7", "g");
		_patch_let($scope2_id, "a6", open);
		_scope($scope2_id, {
			g: content,
			h: open
		});
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.flat ? "p" : Fold, ["Note", { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "a5", "e"), { e: input.note })]) }], 9, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "a5", "e"), { e: input.note })]), 1, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	$ui__input_flat && _patch_write($scope0_id, "wf", Fold, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a4");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_flat || _unfilled_if($scope0_reason, 2)) && input.note,
		f: $ui__input_flat && Fold,
		h: _write_if($scope0_reason, 2) && $input_note__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_flat && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
