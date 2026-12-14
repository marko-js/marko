// tags/text-area.marko
_shells({
	b: "b; b%;<textarea></textarea><!><!>",
	b2: "b2;D l%;<span> </span><!><!>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 2), $fg__input_onKeyDown = _filled_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 3), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<textarea></textarea>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "a", input.error, $wg__input_error, $scope0_reason, 2)}</span>`);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			$cg__input_error && _patch_render($scope1_id, "b0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "b1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, $wg__input_error, 1, 0, 0, ["b2"], $scope0_reason, 2);
	_script($scope0_id, "b3", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "b1", "g");
	_scope($scope0_id, {
		e: input.onKeyDown,
		g: _write_if($scope0_reason, 2) && ($ui__input_error || _unfilled_if($scope0_reason, 3)) && input.actions
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "xe", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xg", input.actions, !_server_guard($scope0_reason, 3)));
});

// template.marko
_shells({ a: "a !a3;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0), $fg__input_error = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const $actions_content__subscribers = /* @__PURE__ */ new Set();
			_set_scope_reason($uf__input_error << 1 | $uf__input_error << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			text_area_default({
				error: input.error,
				onKeyDown: _resume_scoped(function() {
					(($send) => $send())(_el_read_error).click();
				}, "a0", $scope1_id),
				actions: attrTag({ content: _content_resume("a1", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html(`<button>send</button>${_el_mark($scope2_id, "a")}`);
					_subscribe($actions_content__subscribers, _scope($scope2_id, {}));
				}, $scope1_id) })
			});
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, {
				B2: $actions_content__subscribers,
				a: _write_if($scope0_reason, 0) && _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	$fg__input_error && _patch_render($scope0_id, "a2", "e");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		e: input.error,
		f: open
	}) || $fg__input_error && _patch_write($scope0_id, "xe", input.error, !_server_guard($scope0_reason, 0));
}, 1);
