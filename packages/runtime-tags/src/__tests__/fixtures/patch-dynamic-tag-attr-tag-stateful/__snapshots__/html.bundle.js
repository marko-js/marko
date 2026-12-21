// template.marko
_shells({
	a4: "a4",
	a2: "a2 !a3",
	a0: "a0",
	a: "a;D%;<main><!></main>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Wrap = { content: _content_resume("a2", ({ item }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_patch_write($scope2_id, "xe", item);
		let open = true;
		_html(`<button class=toggle>t</button>${_el_mark($scope2_id, "a")}`);
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "a", item, {}, 0, 0, 0, _write_guard($scope2_reason, 0));
				_scope($scope3_id, {});
				return 0;
			}
		}, $scope2_id, "b");
		_script($scope2_id, "a3");
		_patch_render($scope2_id, "a8", "e");
		_patch_let($scope2_id, "a7", open);
		_scope($scope2_id, {
			e: item,
			f: open
		});
	}, $scope0_id) };
	const Plain = { content: _content_resume("a4", ({ item }) => {
		const $scope4_id = _scope_id();
		const $scope4_reason = _scope_reason();
		_dynamic_tag($scope4_id, "a", item, {}, 10, 0, 0, _write_guard($scope4_reason, 0));
		_write_if($scope4_reason, 0) && _scope($scope4_id, {});
	}, $scope0_id) };
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.on ? Wrap : Plain, { item: attrTag({ content: _content_resume("a0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</em>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.note) && _patch_subscribers($scope0_id, "a6", "e"), { e: input.note })]) }) }, 17, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</main>");
	$ui__input_on && _patch_write($scope0_id, "wf", Wrap, 1);
	$ui__input_on && _patch_write($scope0_id, "wg", Plain, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a5");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		f: $ui__input_on && Wrap,
		g: $ui__input_on && Plain,
		i: _write_if($scope0_reason, 2) && $input_note__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a6", "e");
}, 1);
