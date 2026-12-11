// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a4"
]], ["a7"]];
_shells({
	a2: "a2,<span>ok</span>",
	a3: [[[[
		"Pa",
		"a2",
		"1"
	]]], ";b%;<!><!><!>"],
	a4: "a4",
	a: [$setup, ";D%b D ;<main><!><button> </button></main>"],
	a1: "a1;D ;<p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_detail = _client_guard($scope0_reason, 0), $wg__input_detail = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_detail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_detail__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "a", input.promise, () => {
			_scope_id();
			_html("<span>ok</span>");
		}, 1, 0, 0, 0, $scope0_reason, 1, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a6", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a6", 0);
		$wi__input_promise && _resume_branch($scope3_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.detail) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", input.detail, $wg__input_detail, $scope0_reason, 0)}</p>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_detail);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					Ci: $wi__input_detail && 1
				}), $cg__input_detail && "a0", $wg__input_detail);
				$wg__input_detail || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_detail, 1, 0, 0, ["a1"], $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a5", $cg__input_detail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_detail && "a5", $wg__input_detail);
		$wg__input_detail || _resume_branch($scope1_id);
	}, 0, "a4");
	_html(`<button>${_text_mark($scope0_id, "c", count)}</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a7");
	_patch_let($scope0_id, "a9", count);
	_scope($scope0_id, {
		f: input.detail,
		h: count,
		i: $wi__input_detail && $input_detail__closures,
		j: $wi__input_promise && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.detail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a8", "f");
}, 1);
