// tags/shows-sum.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b4: "b4;D%c%;<span><!> <!></span>",
	b: "b;b%;<!><!><!>",
	b3: [[[["Pa", "b4"]]], ";b%;<!><!><!>"]
});
var shows_sum_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $wg__input_a = _write_guard($scope0_reason, 1), $ui__input_a__OR__input_b2 = _unfilled_if($scope0_reason, 0), $ui__input_a = _unfilled_if($scope0_reason, 1), $wi__input_a = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 0);
		$input_a__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", resolveAfter(input.a + input.b, 1), (sum) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", sum + i, $wg__input_a__OR__input_b, $scope0_reason, 0)} ${_text_mark($scope2_id, "b", input.a, $wg__input_a * 2, $scope0_reason, 1)}</span>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b0", $cg__input_a);
			_patch_render($scope2_id, "b1", 0, $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope2_id, {}), $cg__input_a && "b0", $wg__input_a__OR__input_b || $wg__input_a);
			$wg__input_a__OR__input_b || $wg__input_a || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 0);
		$ui__input_a__OR__input_b && _patch_write($scope1_id, "wd", i, 1);
		_patch_render($scope1_id, "b2", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			d: $ui__input_a__OR__input_b && i,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b3", 0, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_a__OR__input_b2 || $ui__input_a) && input.a,
		e: $wi__input_a && $ui__input_a__OR__input_b2 && input.b,
		f: $wi__input_a && $ui__input_a__OR__input_b2 && $input_a__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.a, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && $ui__input_a && _patch_write($scope0_id, "xe", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D l/${_w0}&b`)("b%c")};${((_w0) => `<p> </p>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	shows_sum_default({
		a: 1,
		b: 2
	});
	_patch_child_end();
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
