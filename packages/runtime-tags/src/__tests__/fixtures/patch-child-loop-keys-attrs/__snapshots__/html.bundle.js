// tags/grid.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;b%;<!><!><!>",
	b0: "b0; ;<i></i>"
});
var grid_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_rows = _unfilled_if($scope0_reason, 1), $fg__input_cols = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.rows, (row, r) => {
		const $scope1_id = _scope_id();
		_for_of(input.cols, (col, c) => {
			const $scope2_id = _scope_id();
			_html(`<i${_attr("data-r", r, $scope2_id, "a", $scope0_reason, 1)}${_attr("data-c", c, $scope2_id, "a", $scope0_reason, 2)}></i>${_el_mark($scope2_id, "a", _write_guard($scope0_reason, 0))}`);
			_scope($scope2_id, {});
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "b0", $scope0_reason, 2);
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "b2");
		_scope($scope1_id, {
			M: _unfilled_if($scope0_reason, 2) && r,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 1);
	$fg__input_cols && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b2", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_rows || _unfilled_if($scope0_reason, 2)) && input.cols }) || $fg__input_cols && $ui__input_rows && _patch_write($scope0_id, "xe", input.cols, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `D/${_w0}&lD/${_w1}&l`)("b%c", "b%c")};${((_w0, _w1) => `<div>${_w0}</div><div>${_w1}</div>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	grid_default({
		rows: [1, 2],
		cols: [1]
	});
	_patch_child_end();
	_html("</div><div>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	grid_default({
		rows: input.rows,
		cols: input.cols
	});
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
