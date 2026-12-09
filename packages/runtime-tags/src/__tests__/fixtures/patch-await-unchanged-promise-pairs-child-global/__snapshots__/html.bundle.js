// tags/shows-values.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b4: "b4;D ;<span> </span>",
	b: "b;b%;<!><!><!>",
	b3: [[[["Pa", "b4"]]], ";b%;<!><!><!>"]
});
var shows_values_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $uf__input_promise = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", value + i + $global$1.suffix, 1, (2 | $uf__input_promise) << 1, 0)}</span>`);
			_fill_global_subscribe("b0", $scope2_id, $cg__input_promise);
			$cg__input_promise && _patch_render($scope2_id, "b1");
			_scope($scope2_id, { c: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && value });
		}, 1, 0, 0, 0, $scope0_reason, 0);
		_unfilled_if((2 | $uf__input_promise) << 1, 0) && _patch_write($scope1_id, "wc", i, 1);
		$cg__input_promise && _patch_render($scope1_id, "b2");
		_scope($scope1_id, {
			c: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && i,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b3", 0, 0);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	shows_values_default({ promise: resolveAfter(1, 1) });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
