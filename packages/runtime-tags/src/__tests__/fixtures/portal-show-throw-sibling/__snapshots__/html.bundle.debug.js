// tags/thrower.marko
var thrower_default = _template("__tests__/tags/thrower.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", (() => {
		throw new Error("boom");
	})(), {}, 0, 0, 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		const $show = input.show !== false;
		_show_start($show, $wg__input_show);
		thrower_default({});
		_show_end($scope1_id, "#text/2", $show, $wg__input_show);
		$wi__input_show && _subscribe($input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), "__tests__/template.marko_1_input_show#0:4/subscribe", $wg__input_show);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<span>caught</span>");
	}, 0, "__tests__/template.marko_2*content");
	_portal_body("body", () => {
		const $scope3_id = _scope_id();
		_html("<div class=ok>ok</div>");
	}, $scope0_id, "#portal/1");
	$wi__input_show && _scope($scope0_id, { "ClosureScopes:input_show/5": $input_show__closures }, "__tests__/template.marko", 0);
}, 1);
