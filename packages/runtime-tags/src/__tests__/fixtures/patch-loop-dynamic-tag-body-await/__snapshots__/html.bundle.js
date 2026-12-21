// tags/card.marko
_shells({ b: "b !b0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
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

// template.marko
_shells({
	a1: "a1",
	a5: "a5;b%;<!><!><!>",
	a: "a;b%;<!><!><!>",
	a4: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 0), $cg__input_rows = _client_guard($scope0_reason, 0), $wi__input_rows = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		const $for_content__row_label__closures = /* @__PURE__ */ new Set();
		const $for_content__row_card__closures = /* @__PURE__ */ new Set();
		_await($scope1_id, "a", row.p, (v) => {
			const $scope2_id = _scope_id();
			const $await_content__v__closures = /* @__PURE__ */ new Set();
			_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 0) ? 0 : row.card ? card_default : "div", {}, 2, _content_resume("a1", () => {
				const $scope3_id = _scope_id(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
				_scope_reason();
				_html(`<b>${_text_mark($scope3_id, "a", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope3_id, "b", v, $wg__input_rows * 2, $scope0_reason, 0)}</b>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a2", $cg__input_rows);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a3", $cg__input_rows);
				_subscribe($ui__input_rows && $await_content__v__closures, _subscribe($ui__input_rows && $for_content__row_label__closures, _scope($scope3_id, { _: $wi__input_rows && _scope_with_id($scope2_id) }), $cg__input_rows && "a2", $wg__input_rows), $cg__input_rows && "a3", $wg__input_rows);
				$wg__input_rows || _resume_branch($scope3_id);
			}, $scope2_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xf", row?.label) && _patch_subscribers($scope1_id, "a6", "f"), { f: row?.label }), $scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope2_id, "xc", v) && _patch_subscribers($scope2_id, "a7", "c"), {
				c: v,
				_: $scope($scope1_id)
			})]), 0, $wg__input_rows, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_rows);
			$wi__input_rows && _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_card__closures, _scope($scope2_id, { i: $await_content__v__closures }), $cg__input_rows && "a0", $wg__input_rows);
		}, 1, 0, 0, $scope0_reason, 0);
		$wi__input_rows && _scope($scope1_id, {
			h: $for_content__row_label__closures,
			g: _unfilled_if($scope0_reason, 0) && $for_content__row_card__closures
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
