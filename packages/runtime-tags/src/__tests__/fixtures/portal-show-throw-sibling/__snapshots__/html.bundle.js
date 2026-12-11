// tags/thrower.marko
var thrower_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", (() => {
		throw new Error("boom");
	})(), {}, 0, 0, 0);
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const $show = input.show !== false;
		_show_start($show, $wg__input_show);
		thrower_default({});
		_show_end($scope1_id, "c", $show, $wg__input_show);
		$wi__input_show && _subscribe($input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", $wg__input_show);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<span>caught</span>");
	}, 0, "a1");
	_portal_body("body", () => {
		_scope_id();
		_html("<div class=ok>ok</div>");
	}, $scope0_id, "b");
	$wi__input_show && _scope($scope0_id, { f: $input_show__closures });
}, 1);
