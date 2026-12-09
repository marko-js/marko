// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"",
	"a6"
]]];
_shells({
	a2: "a2;D ;<b> </b>",
	a3: "a3;b%bD ;<!><!><span> </span>",
	a: [$setup, ";D%;<main><!></main>"],
	a1: [[[["Pa", "a2"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show__OR__input_a = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 4), $cg__input_label = _client_guard($scope0_reason, 4), $ui__input_a = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.a, (a) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "a", a, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</b>`);
					_scope($scope4_id, {});
				}, 1, 0, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a0", 1);
				$wi__input_show__OR__input_a && _subscribe(_unfilled_if($scope0_reason, 3) && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 3) && "a0", 0);
				$wi__input_show__OR__input_a && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 2);
		_html(`<span>${_text_mark($scope1_id, "b", input.label, $wg__input_label, $scope0_reason, 4)}</span>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a4", $cg__input_show);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a5", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_show && "a4", $wg__input_show || $wg__input_label), $cg__input_label && "a5", $wg__input_show || $wg__input_label);
		$wg__input_show || $wg__input_label || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a6");
	_html("</main>");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_a) && input.a,
		h: _write_if($scope0_reason, 3) && ($ui__input_a || $ui__input_show) && $input_a__closures,
		g: $wi__input_show && $ui__input_show && $input_show__closures,
		i: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_label__closures
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "a7", "e");
}, 1);
