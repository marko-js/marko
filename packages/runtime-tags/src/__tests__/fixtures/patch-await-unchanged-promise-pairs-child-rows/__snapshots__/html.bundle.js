// tags/shows-values.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b3: "b3;D ;<span> </span>",
	b: "b;b%;<!><!><!>",
	b2: [[[["Pa", "b3"]]], ";b%;<!><!><!>"]
});
var shows_values_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id(), $ui__input_promise = _unfilled_if($scope0_reason, 0);
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", value + i, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			$cg__input_promise && _patch_render($scope2_id, "b0");
			_scope($scope2_id, {});
		}, 1, 0, 0, 0, $scope0_reason, 0);
		$ui__input_promise && _patch_write($scope1_id, "wc", i, 1);
		$cg__input_promise && _patch_render($scope1_id, "b1");
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			c: $ui__input_promise && i,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b2", 0, 0);
	_scope($scope0_id, {});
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
	shows_values_default({ promise: resolveAfter(1, 1) });
	_patch_child_end();
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
