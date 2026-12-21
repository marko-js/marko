// template.marko
_shells({
	a6: "a6",
	a4: "a4 !a5",
	a2: "a2",
	a0: "a0",
	a: "a;D%;<main><!></main>",
	a12: "a12;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 4), $wg__input_a = _write_guard($scope0_reason, 4), $cg__input_b = _client_guard($scope0_reason, 5), $wg__input_b = _write_guard($scope0_reason, 5), $ui__input_on = _unfilled_if($scope0_reason, 3), $wi__input_on = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_b__closures = /* @__PURE__ */ new Set();
	const Wrap = { content: _content_resume("a4", ({ item }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $wg__item = _write_guard($scope3_reason, 0);
		_patch_write($scope3_id, "xe", item);
		let open = true;
		_html(`<button class=toggle>t</button>${_el_mark($scope3_id, "a")}`);
		_if(() => {
			{
				const $scope4_id = _scope_id();
				_for_of(item, (it) => {
					const $scope5_id = _scope_id();
					_dynamic_tag($scope5_id, "a", it, {}, 0, 0, 0, $wg__item);
					_write_if($scope3_reason, 0) && _scope($scope5_id, {});
				}, 0, $scope4_id, "a", $wg__item, $wg__item);
				_scope($scope4_id, {});
				return 0;
			}
		}, $scope3_id, "b");
		_script($scope3_id, "a5");
		_patch_render($scope3_id, "a11", "e");
		_patch_let($scope3_id, "a10", open);
		_scope($scope3_id, {
			e: item,
			f: open
		});
	}, $scope0_id) };
	const Plain = { content: _content_resume("a6", ({ item }) => {
		const $scope6_id = _scope_id();
		const $scope6_reason = _scope_reason();
		_for_of(item, (it) => {
			const $scope7_id = _scope_id();
			_dynamic_tag($scope7_id, "a", it, {}, 10, 0, 0, _write_guard($scope6_reason, 0));
			_write_if($scope6_reason, 0) && _scope($scope7_id, {});
		}, 0, $scope6_id, "a", 1, 1, 1, 0, 0, "a12");
		_scope($scope6_id, {});
	}, $scope0_id) };
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.on ? Wrap : Plain, { item: attrTags(attrTag({ content: _content_resume("a0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.a, $wg__input_a, $scope0_reason, 4)}</em>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_a);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_a__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_a && "a1", $wg__input_a);
		$wg__input_a || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.a) && _patch_subscribers($scope0_id, "a8", "e"), { e: input.a })]) }), { content: _content_resume("a2", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "a", input.b, $wg__input_b, $scope0_reason, 5)}</b>`);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "a3", $cg__input_b);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_b__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_b && "a3", $wg__input_b);
		$wg__input_b || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "xf", input.b) && _patch_subscribers($scope0_id, "a9", "f"), { f: input.b })]) }) }, 17, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
	_html("</main>");
	$ui__input_on && _patch_write($scope0_id, "wg", Wrap, 1);
	$ui__input_on && _patch_write($scope0_id, "wh", Plain, 1);
	_client_guard($scope0_reason, 3) && _patch_render($scope0_id, "a7");
	_scope($scope0_id, {
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.a,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 5)) && input.b,
		g: $ui__input_on && Wrap,
		h: $ui__input_on && Plain,
		j: _write_if($scope0_reason, 4) && $input_a__closures,
		k: _write_if($scope0_reason, 5) && $input_b__closures
	}) || (_filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a8", "e"), _filled_guard($scope0_reason, 5) && $ui__input_on && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "a9", "f"));
}, 1);
