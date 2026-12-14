// tags/shows-values.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b4: "b4;D%c%;<span><!> <!></span>",
	b: "b;b%;<!><!><!>",
	b3: [[[["Pa", "b4"]]], ";b%;<!><!><!>"]
});
var shows_values_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id(), $ui__input_promise = _unfilled_if($scope0_reason, 1);
		$input_label__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", value + i, $wg__input_promise, $scope0_reason, 1)} ${_text_mark($scope2_id, "b", input.label, $wg__input_label * 2, $scope0_reason, 2)}</span>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b0", $cg__input_label);
			$cg__input_promise && _patch_render($scope2_id, "b1");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "b0", $wg__input_promise || $wg__input_label);
			$wg__input_promise || $wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 1);
		$ui__input_promise && _patch_write($scope1_id, "wc", i, 1);
		$cg__input_promise && _patch_render($scope1_id, "b2");
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			c: $ui__input_promise && i,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b3", 0, 0);
	_scope($scope0_id, { g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures });
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	shows_values_default({
		promise: resolveAfter(1, 1),
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
